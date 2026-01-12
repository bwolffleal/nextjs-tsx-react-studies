// src/lib/api.ts
import { User, Stats } from "@/types"; // Importamos do arquivo novo

export const fakeApi = {
  // Dizemos explicitamente: "Eu prometo retornar um User"
  getUser: async (): Promise<User> => {
    return new Promise(resolve => setTimeout(() => {
      resolve({
        id: 1,
        name: "Dev Sênior",
        role: "editor", // O TS agora sabe que esse "admin" é válido
        address: null,
        isVerified: 1,
        skills: ["React", "Next.js", "Tailwind", "Typescript", "Jest"]
      });
    }, 1500));
  },
  
  getStats: async (): Promise<Stats> => {
    return new Promise(resolve => setTimeout(() => {
      resolve({
        followers: 0,
        projects: null,
      });
    }, 1500));
  }
};