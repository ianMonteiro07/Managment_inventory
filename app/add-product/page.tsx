import Sidebar from "@/components/sidebar"
import { createProduct } from "@/lib/actions/products"
import { getCurrentUser } from "@/lib/auth"
import Link  from "next/link"


export default async function AddProductPage(){
    const user = await getCurrentUser()
    return <div className="min-h-screen bg-gray-50"><Sidebar currentPath="/add-product"/>
    <main className="ml-64 p-8">
        <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-900">Add Product</h1>
                        <p className="text-sm text-gray-500">Add a new product to your inventory!</p>
                    </div>
                </div>
            </div>
        <div className="max-w-2xl">
            <div className="bg-pink-500 rounded-lg border border-gray-300 p-6">
                <form className="space-y-6" action={createProduct}>
                    {/*Product Name input */}
                    <div>
                        <label htmlFor="name" className="text-bold block text-sm font-medium text-white mb-2">Product Name *</label>
                        <input type="text" id="name" name="name" required className=" bg-white w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent" placeholder="Enter Product Name"/>
                    </div>

                        {/*Product Price input */}


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                        <label htmlFor="price" className="text-bold block text-sm font-medium text-white mb-2">Price *</label>
                        <input type="number" id="price" name="price" step="0.01" min="0" required className=" bg-white w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent" placeholder="0.0"/>
                    </div>

                    {/*Product Quantity input */}

                    <div>
                        <label htmlFor="quantity" className="text-bold block text-sm font-medium text-white mb-2">Quantity*</label>
                        <input type="number" id="quantity" name="quantity" step="1" min="0" required className=" bg-white w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent" placeholder="0"/>
                    </div>
                    </div>

                    {/*Product Sku input */}

                    <div>
                        <label htmlFor="sku" className="text-bold block text-sm font-medium text-white mb-2">Sku (optional) *</label>
                        <input type="text" id="sku" name="sku" className=" bg-white w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent" placeholder="Enter SKU"/>
                    </div>

                    {/*Product lowstock input */}
                        <div>
                        <label htmlFor="lowStockAt" className="text-bold block text-sm font-medium text-white mb-2">Low Stock (optional) *</label>
                        <input type="number" id="lowStockAt" name="lowStockAt" min="0" className=" bg-white w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent" placeholder="Enter low stock threshold"/>
                        </div>

                        {/*buttons */}
                        <div className="flex gap-5">
                            <button type="submit" className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700">Add Product</button>
                            <Link href= "/inventory" className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700">Cancel</Link>
                        </div>
                </form>
            </div>
        </div>
    </main>
</div>
}