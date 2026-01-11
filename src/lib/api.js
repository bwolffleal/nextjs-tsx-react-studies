// --- SIMULAÇÃO DE BACK-END (NÃO MEXER) ---
export const fakeApi = {
    getUser: async () => {
      return new Promise(resolve => setTimeout(() => {
        resolve({
          id: 1,
          name: "Dev Sênior",
          role: "admin", // pode ser: admin, editor, guest
          address: null, // O endereço veio nulo (bug comum)
          isVerified: 1, // O back mandou 1 ao invés de true
        });
      }, 1500));
    },
    getStats: async () => {
      return new Promise(resolve => setTimeout(() => {
        resolve({
          followers: 0, // Zero é um número válido aqui!
          projects: null, // Nulo significa que não carregou
        });
      }, 1500));
    }
  };