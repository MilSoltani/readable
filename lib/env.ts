import { z } from "zod";

const envSchema = z.object({
  DB_HOST: z.string(),
  DB_PORT: z.coerce.number(),
  DB_NAME: z.string(),
  DB_USER: z.string(),
  DB_PASS: z.string(),
  DB_SSL: z.string().transform((val) => val === "true"),
  JWT_SECRET: z.string(),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error(
    "❌ Invalid environment variables:",
    z.flattenError(_env.error),
  );
  throw new Error("Invalid environment variables");
}

export const env = _env.data;
