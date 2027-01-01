import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai'
import {
  buildPublicSystemPrompt,
  buildSiteContext,
  buildStudioSnapshot,
  buildStudioSystemPrompt,
} from '@/lib/ai/prompts'
import { createStudioTools } from '@/lib/ai/tools'

export const maxDuration = 60

const MODEL_ID = 'anthropic/claude-sonnet-5.5'

type ChatPayload = { messages?: UIMessage[]; mode?: 'public' | 'studio' }

export async function POST(request: Request) {
  let payload: ChatPayload
  try {
    payload = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const messages = payload.messages
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: 'No messages provided.' }, { status: 400 })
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
      model: MODEL_ID,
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
    return Response.json({ error: 'The desk is unavailable right now.' }, { status: 502 })
  }
}
