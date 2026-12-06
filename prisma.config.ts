import "dotenv/config";
import { defineConfig } from "prisma/config";

// `prisma generate` (postinstall) não conecta ao banco; o fallback evita falhar onde
// DATABASE_URL ainda não existe (ex.: install na Vercel). Migrate/seed exigem a URL real.
const databaseUrl = process.env.DATABASE_URL ?? "postgresql://placeholder:placeholder@localhost:5432/placeholder";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  datasource: { url: databaseUrl },
});
