// src/components/FollowButton.tsx
"use client";
import { checkFollow } from "../app/action";
import { useState } from "react";

export default function FollowButton() {
  const [following, setFollowing] = useState(false);
  const [isPending, setIsPending] = useState(false);

  return (
    <button
    disabled={isPending}
    onClick={async () => {
      setIsPending(true)
      // 1. Calculamos qual será o novo estado
      const newState = !following; 
    
      // 2. Atualizamos a tela (Visual)
      setFollowing(newState);
    
      // 3. Enviamos ESSE novo estado para o servidor
      await checkFollow(newState);
      setIsPending(false)
    }}
      // Classes base: w-full, py-2, rounded, transition (animação suave)
      // Condicional: Se following, usa cinza. Se não, usa azul.
      className={`
        w-full py-2 px-4 rounded-lg font-bold transition-colors duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${following 
          ? "bg-gray-200 text-gray-700 hover:bg-gray-300" 
          : "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/30"
        }
      `}
    >
      {following ? "Deixar de Seguir" : "Seguir"}
    </button>
  );
}