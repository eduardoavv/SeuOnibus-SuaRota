import createClient from "openapi-fetch";
import type { components, paths } from "./schema.js";

export type Schemas = components["schemas"];
export type CriarLocalizacaoRfidPayload = Schemas["CreateLocalizacaoRfidDto"];
export type CriarRotaPayload = Schemas["CreateRotasDto"];
export type LoginPayload = Schemas["LoginDto"];

export function criarClienteApi(baseUrl: string) {
  return createClient<paths>({ baseUrl });
}

export async function executarCenarioPrincipal(baseUrl: string) {
  const client = criarClienteApi(baseUrl);

  const health = await client.GET("/health");
  const rotas = await client.GET("/rotas");
  const ultimaRfid = await client.GET(
    "/localizacoes/rfid/{identificacaoRFID}/ultima",
    {
      params: {
        path: { identificacaoRFID: "RFID-EXEMPLO-01" },
      },
    },
  );

  return {
    healthStatus: health.response.status,
    rotasStatus: rotas.response.status,
    ultimaRfidStatus: ultimaRfid.response.status,
  };
}
