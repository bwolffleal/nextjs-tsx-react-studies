// src/components/FollowButton.tsx
"use client";

import { useState } from "react";

export default function FollowButton() {
  const [following, setFollowing] = useState(false);

  return (
    <button
      onClick={() => setFollowing(!following)}
      // Classes base: w-full, py-2, rounded, transition (animação suave)
      // Condicional: Se following, usa cinza. Se não, usa azul.
      className={`
        w-full py-2 px-4 rounded-lg font-bold transition-colors duration-200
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