// src/lib/api.ts
import { User, Stats } from "@/types"; // Importamos do arquivo novo

let userFollows = 0;

export const fakeApi = {
  getUser: async (slug: string = "padrao"): Promise<User> => {
    console.log("API: Fui chamada com o slug:", slug);
    // Simulamos dados diferentes baseados no nome
    if (slug === "ber") {
      return {
        id: 2,
        name: "Bernardo",
        role: "admin",
        isVerified: 1,
        address: null,
        avatar: "/globe.svg", // Use a mesma imagem por enquanto
        skills: ["Speedrun", "Futebol", "Academia"]
      };
    }

    // Retorno padrão (seu perfil original)
    return {
      id: 1,
      name: "Dev Full Stack",
      role: "admin",
      isVerified: 1,
      address: null,
      avatar: "/globe.svg",
      skills: ["React", "Next.js", "Tailwind"]
    };
  },
  
  getStats: async (): Promise<Stats> => {
    return new Promise(resolve => setTimeout(() => {
      resolve({
        followers: userFollows,
        projects: null,
      });
    }, 100));
  },

  updateFollowers: async (shouldFollow: boolean): Promise<number> => {
    await new Promise(resolve => setTimeout(resolve, 100))
    const newValue = shouldFollow ? userFollows +1 : userFollows -1;
    userFollows = Math.max(0, newValue);
    return userFollows
  }
};

/*export function updateFollowers(shouldFollow: boolean) {
    const newValue = shouldFollow ? userFollows +1 : userFollows -1;
    userFollows = Math.max(0, newValue);
  return(
    userFollows
  )
}*/