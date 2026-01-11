// src/app/page.tsx
import ProfileCard from "@/components/ProfileCard"; // Importamos o visual
import { fakeApi } from "@/lib/api"; // Importamos a API

// --- CONCEITO SÊNIOR: Server Component ---
// 1. A função é 'async' (O componente pode esperar!)
export default async function Home() {
  
  // 2. Fazemos o fetch direto aqui (No servidor)
  // O usuário nem recebe o JS da fakeApi, ele já recebe o resultado.
  const [user, stats] = await Promise.all([
    fakeApi.getUser(),
    fakeApi.getStats()
  ]);

  // 3. Passamos os dados prontos para o componente visual
  return (
    <main style={{ padding: 50, display: 'flex', justifyContent: 'center' }}>
      
      <ProfileCard 
        user={user} 
        stats={stats} 
      />

    </main>
  );
}