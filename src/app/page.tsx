// src/app/page.tsx
import ProfileCard from "@/components/ProfileCard"; // Importamos o visual
import { fakeApi } from "@/lib/api"; // Importamos a API
import Link from "next/link";

// --- CONCEITO SÊNIOR: Server Component ---
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-slate-900 text-white">
      <h1 className="text-4xl font-bold mb-8">Escolha um Perfil</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CARD 1: Link para o Bernardo */}
        <Link 
          href="/profile/ber" 
          className="block p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all group"
        >
          <h2 className="text-2xl font-bold mb-2 group-hover:text-blue-400">
            Bernardo &rarr;
          </h2>
          <p className="text-slate-400">
            Admin, Speedrunner e fã de Futebol.
          </p>
        </Link>

        {/* CARD 2: Link para Padrão */}
        <Link 
          href="/profile/padrao" 
          className="block p-6 bg-slate-800 rounded-xl border border-slate-700 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20 transition-all group"
        >
          <h2 className="text-2xl font-bold mb-2 group-hover:text-purple-400">
            Usuário Padrão &rarr;
          </h2>
          <p className="text-slate-400">
            Testes, Front e Back.
          </p>
        </Link>
      </div>

      <p className="mt-12 text-slate-500 text-sm">
        Feito com Next.js 15 e Tailwind
      </p>
    </main>
  );
}