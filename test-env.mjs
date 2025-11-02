#!/usr/bin/env node

console.log("=== Variáveis de Ambiente Disponíveis ===");
console.log("PLUGGY_CLIENT_ID:", process.env.PLUGGY_CLIENT_ID ? "✓ Configurado" : "✗ Não configurado");
console.log("PLUGGY_CLIENT_SECRET:", process.env.PLUGGY_CLIENT_SECRET ? "✓ Configurado" : "✗ Não configurado");
console.log("");
console.log("=== Todas as variáveis com 'PLUGGY' ===");
Object.keys(process.env)
  .filter(k => k.includes("PLUGGY"))
  .forEach(k => console.log(`${k}: ${process.env[k]?.substring(0, 20)}...`));
console.log("");
console.log("=== Todas as variáveis de ambiente ===");
console.log(Object.keys(process.env).sort());
