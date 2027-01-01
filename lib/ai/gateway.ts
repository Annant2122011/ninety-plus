export const AI_MODEL_ID = 'anthropic/claude-sonnet-5.5'

/**
 * Vercel AI Gateway authenticates through `AI_GATEWAY_API_KEY`, or automatically on a Vercel
 * deployment through the project's OIDC token. Local sandboxes without either cannot call it.
 */
export function hasGatewayCredentials(): boolean {
  return Boolean(
    process.env.AI_GATEWAY_API_KEY ||
      process.env.VERCEL_OIDC_TOKEN ||
      process.env.VERCEL === '1',
  )
}

export const GATEWAY_NOT_CONNECTED_MESSAGE =
  'The AI desk is not connected in this environment yet. Vercel AI Gateway authenticates automatically on a Vercel deployment; in a local preview it needs AI_GATEWAY_API_KEY set in the project environment.'
