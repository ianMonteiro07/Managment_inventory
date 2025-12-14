import { SignIn } from "@stackframe/stack"
import Link from "next/link"

export default function SignInPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-purple-100">
            {/* Adicionei classes aqui para forçar a cor dos filhos (children) */}
            <div className="max-w-md w-full space-y-8 [&_h1]:text-gray-900 [&_p]:text-gray-600 [&_label]:text-gray-700">
                
                <SignIn 
                    // Se o componente aceitar classes diretas, você pode tentar fullPage={false} 
                    // ou passar estilos, mas o CSS pai acima é mais garantido.
                />
                
                <div className="text-center">
                    <Link 
                        href="/" 
                        className="text-purple-600 hover:text-purple-800 transition-colors text-sm font-medium flex"
                    >
                        Go back home
                    </Link>
                </div>
            </div>
        </div>
    );
}