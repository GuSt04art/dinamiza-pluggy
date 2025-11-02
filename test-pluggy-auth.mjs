import axios from 'axios';

const PLUGGY_API_BASE_URL = "https://api.pluggy.ai";
const CLIENT_ID = process.env.PLUGGY_CLIENT_ID;
const CLIENT_SECRET = process.env.PLUGGY_CLIENT_SECRET;

console.log("=== Teste de Autenticação Pluggy ===");
console.log("CLIENT_ID:", CLIENT_ID ? `${CLIENT_ID.substring(0, 8)}...` : "NÃO DEFINIDO");
console.log("CLIENT_SECRET:", CLIENT_SECRET ? `${CLIENT_SECRET.substring(0, 8)}...` : "NÃO DEFINIDO");

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error("❌ Erro: Credenciais não definidas!");
  process.exit(1);
}

try {
  console.log("\n📡 Enviando requisição para:", `${PLUGGY_API_BASE_URL}/auth`);
  
  const response = await axios.post(
    `${PLUGGY_API_BASE_URL}/auth`,
    {
      clientId: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  console.log("✅ Autenticação bem-sucedida!");
  console.log("\nResposta completa:", JSON.stringify(response.data, null, 2));
  console.log("\nAPI Key:", response.data.apiKey ? `${response.data.apiKey.substring(0, 8)}...` : "N/A");
  console.log("Expira em:", response.data.expiresIn, "segundos");
  
} catch (error) {
  console.error("❌ Erro ao autenticar:");
  console.error("Status:", error.response?.status);
  console.error("Mensagem:", error.response?.data?.message || error.message);
  console.error("Dados:", error.response?.data);
  process.exit(1);
}
