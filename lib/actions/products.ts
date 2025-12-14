"use server"
import { getCurrentUser } from "../auth";
import { prisma } from "@/lib/prisma"
import { z } from "zod" // <--- AQUI ERA O ERRO (Removido 'undefined')
import { revalidatePath } from "next/cache";
import { redirect } from "next/dist/server/api-utils";

const ProductSchema = z.object({
    name: z.string().min(1, "Name is required"),
    price: z.coerce.number().nonnegative("Price must be non-negative"),
    quantity: z.coerce.number().int().min(0).optional(),
    sku: z.string().optional(),
    lowStockAt: z.coerce.number().int().min(0).optional(),
});

export async function deleteProduct(formData: FormData) {
    const user = await getCurrentUser();
    if (!user) throw new Error("Unauthorized");

    const id = String(formData.get("id") || "");

    await prisma.product.deleteMany({
        where: { id: id, userId: user.id },
    });
    
    revalidatePath("/produtos");
}

export async function createProduct(formData: FormData) {
    const user = await getCurrentUser();

    if (!user) throw new Error("Unauthorized");

    // Lógica correta para campos opcionais:
    // Se o campo estiver vazio (""), passamos undefined (o nativo do JS)
    // Se tiver valor, passamos o valor.
    const rawSku = formData.get("sku");
    const rawLowStock = formData.get("lowStockAt");
    const rawQuantity = formData.get("quantity");

    const parsed = ProductSchema.safeParse({
        name: formData.get("name"),
        price: formData.get("price"),
        // Verifica se é string vazia. Se for, usa undefined.
        quantity: rawQuantity === "" ? undefined : rawQuantity,
        sku: rawSku === "" ? undefined : rawSku, 
        lowStockAt: rawLowStock === "" ? undefined : rawLowStock,
    });

    if (!parsed.success) {
        console.error("Erro detalhado Zod:", parsed.error.flatten().fieldErrors);
        throw new Error("Erro de validação: Verifique os dados inseridos.");
    }

    try {
        await prisma.product.create({
            data: { ...parsed.data, userId: user.id }
        });
        
        revalidatePath("/produtos"); // Ou a rota onde sua tabela está
    
    } catch (error) {
        console.error(error);
        throw new Error("Falha ao criar produto no banco de dados");
    }
}

