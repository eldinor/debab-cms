import { readFile } from "node:fs/promises";

export async function GET() {
  const configPath = new URL("../../../public/admin/config.yml", import.meta.url);
  const body = await readFile(configPath, "utf-8");

  return new Response(body, {
    headers: {
      "Content-Type": "text/yaml; charset=utf-8"
    }
  });
}
