import ProfileCard from "@/components/ProfileCard";
import { fakeApi } from "@/lib/api";
import Link from "next/link";

interface PageProps {
    params: Promise<{ slug: string }>;
}

// 1. O Next.js injeta 'params' automaticamente nas páginas
export default async function PerfilPage(props: PageProps) {
    const params = await props.params;
    const slug = params.slug;
    // 3. Pedimos para a API buscar ESSE usuário específico
    const user = await fakeApi.getUser(slug);
    
    // O getStats pode continuar fixo por enquanto, ou você pode adaptar depois
    const stats = await fakeApi.getStats();

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
        <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-700">
            Perfil: <span className="text-blue-600">{params.slug}</span>
            </h1>
            <p className="text-gray-500">Essa página foi gerada dinamicamente!</p>
        </div>
        <div className="w-full max-w-sm mb-4">
            <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors duration-200 font-medium"
            >
            {/* Seta feita com SVG para ficar bonitinha */}
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6"/>
            </svg>
            Voltar para Home
            </Link>
        </div>
        <ProfileCard user={user} stats={stats} />
        
        </main>
    );
}