// src/types.ts (Arquivo novo)

export interface User {
    id: number;
    name: string;
    // AQUI está o segredo: definimos os valores exatos
    role: 'admin' | 'editor' | 'guest'; 
    address: {
      city: string;
    } | null;
    isVerified: number;
    skills: string[];
  }
  
  export interface Stats {
    followers: number;
    projects: number | null;
  }