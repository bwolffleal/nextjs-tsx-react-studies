// src/components/ProfileCard.tsx
import React from 'react';
import { User, Stats } from "@/types";
import FollowButton from "./FollowButton";

// Mapeamos o Cargo -> Classe de Borda do Tailwind
const ROLE_CLASSES: Record<string, string> = {
   admin: 'border-yellow-400',
   editor: 'border-blue-500',
   guest: 'border-gray-300'
};

interface ProfileCardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  user: User | null;
  stats: Stats | null;
}

export default function ProfileCard({ className = "", user, stats, ...rest }: ProfileCardProps) {
  
  // Lógica: Tenta pegar a classe do cargo. Se não achar, usa cinza.
  const borderClass = (user?.role && ROLE_CLASSES[user.role]) || 'border-gray-300';

  return (
    <div 
      // Tailwind: w-full (largura), max-w-sm (trava em 384px), bg-white, shadow-lg, rounded-xl
      // border-4 (espessura) + a cor dinâmica que calculamos
      className={`
        w-full max-w-sm bg-yellow-100 shadow-lg rounded-xl p-6 border-4 
        ${borderClass} ${className}
      `} 
      {...rest}
    >
      
      {/* Header: Flexbox para alinhar Avatar e Texto */}
        <div className="flex items-center gap-4 mb-6">
            <img 
                src="https://via.placeholder.com/150" 
                alt="Avatar" 
                // h-20 w-20 (80px), rounded-full (círculo), object-cover
                className="h-20 w-20 rounded-full object-cover border border-gray-100" 
            />
            
            <div className="flex flex-col">
            <span className="text-xs text-gray-400 mb-1 font-medium">
                📍 {user?.address?.city ?? "Localização Desconhecida"}
            </span>

            <h1 className="text-xl font-bold text-gray-800">
                {user?.name ?? "Anônimo"}
            </h1>
            
            { !!user?.isVerified && (
                <span className="text-xs text-green-600 font-bold mt-1 bg-green-50 px-2 py-0.5 rounded-full w-fit">
                Verificado ☑️
                </span> 
            )}
            </div>
        </div>
        <div className='mt-6 border-t border-gray-100 pt-4'>
            <h4 className='text-sm font-bold text-gray-500 mb-3'>Skills</h4>
            <div className='flex justify-start flex-wrap gap-2'>
                {user?.skills.map((skill) => (
                    <span key={skill} className='bg-gray-100 text-gray-700 text-xs font-semibold py-1 px-3 rounded-full'>
                        {skill}
                    </span>
                ))}
            </div>
        </div>
        {/* Stats: Flexbox com justify-around (espalhar) */}
        <div className="flex justify-around border-t border-gray-100 pt-4">
            <div className="text-center">
            <strong className="block text-xs text-gray-500 uppercase tracking-wide">
                Seguidores
            </strong>
            <p className="text-lg font-bold text-gray-800">
                {stats?.followers ?? 0}
            </p>
            </div>
            
            <div className="text-center">
            <strong className="block text-xs text-gray-500 uppercase tracking-wide">
                Projetos
            </strong>
            <p className="text-lg font-bold text-gray-800">
                {stats?.projects ?? 10}
            </p>
            </div>
        </div>
            
        {/* O Botão Client-Side */}
        <div className="mt-6">
            <FollowButton />
        </div>

    </div>
  );
}