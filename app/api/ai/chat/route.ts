import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai'
import {
  AI_MODEL_ID,
  GATEWAY_NOT_CONNECTED_MESSAGE,
  hasGatewayCredentials,
} from '@/lib/ai/gateway'
import {
  buildPublicSystemPrompt,
  buildSiteContext,
  buildStudioSnapshot,
  buildStudioSystemPrompt,
} from '@/lib/ai/prompts'
import { createStudioTools } from '@/lib/ai/tools'

export const maxDuration = 60

type ChatPayload = { messages?: UIMessage[]; mode?: 'public' | 'studio' }

export async function POST(request: Request) {
  let payload: ChatPayload
  try {
    payload = await request.json()
  } catch {
    return new Response('Invalid request body.', { status: 400 })
  }

  const messages = payload.messages
  if (!Array.isArray(messages) || messages.length === 0) {
    return new Response('No messages provided.', { status: 400 })
  }

  if (!hasGatewayCredentials()) {
    return new Response(GATEWAY_NOT_CONNECTED_MESSAGE, { status: 503 })
  }

  const isStudio = payload.mode === 'studio'
  // Content edits write Markdown files into the repository, which only works in the
  // v0 workspace. A deployed site answers questions but refuses writes.
  const canWrite = process.env.NODE_ENV !== 'production'

  const system = isStudio
    ? buildStudioSystemPrompt(await buildStudioSnapshot())
    : buildPublicSystemPrompt(await buildSiteContext())

  try {
    const result = streamText({
      model: AI_MODEL_ID,
      system,
      messages: await convertToModelMessages(messages),
      ...(isStudio
        ? { tools: createStudioTools({ canWrite }), stopWhen: isStepCount(8) }
        : {}),
    })

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({
        stream: result.stream,
        onError: (error) => {
          console.error('[v0] AI stream error:', error)
          return 'The desk could not finish that answer. Please try again.'
        },
      }),
    })
  } catch (error) {
    console.error('[v0] AI chat failed to start:', error)
    return new Response('The desk is unavailable right now.', { status: 502 })
  }
}
