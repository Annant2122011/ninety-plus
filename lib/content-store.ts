import fs from 'node:fs/promises'
import path from 'node:path'
import { revalidatePath } from 'next/cache'
import { formatErrors, serializeEntry, validate } from 'v0-cms/core'
import config from '@/v0-cms.config'

export type CollectionName = keyof typeof config.collections

const CONTENT_DIR = path.join(process.cwd(), '.v0-cms')
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function toSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80)
}

export type SaveContentResult =
  | { ok: true; slug: string; status: string }
  | { ok: false; error: string }

/**
 * Validates an entry against the collection schema from v0-cms.config.ts and writes it to
 * `.v0-cms/<collection>/<slug>.md`, revalidating the site so the change shows up immediately.
 */
export async function saveContent(
  collection: CollectionName,
  input: { slug?: string; slugSource: string; data: Record<string, unknown>; body?: string },
): Promise<SaveContentResult> {
  const definition = config.collections[collection]

  const slug = input.slug ? toSlug(input.slug) : toSlug(input.slugSource)
  if (!slug || !SLUG_PATTERN.test(slug)) {
    return { ok: false, error: 'A valid slug (lowercase letters, numbers, dashes) could not be derived.' }
  }

  const validation = await validate(definition.schema, input.data)
  if (!validation.ok) {
    return { ok: false, error: `Validation failed: ${formatErrors(validation.errors)}` }
  }

  const data = validation.value as Record<string, unknown>
  const body = definition.body === false ? '' : (input.body ?? '')
  const target = path.join(CONTENT_DIR, collection, `${slug}.md`)

  try {
    await fs.mkdir(path.dirname(target), { recursive: true })
    await fs.writeFile(target, serializeEntry(data, body), 'utf8')
  } catch (error) {
    return {
      ok: false,
      error: `Could not write the content file: ${error instanceof Error ? error.message : 'unknown error'}`,
    }
  }

  revalidatePath('/', 'layout')
  return { ok: true, slug, status: typeof data.status === 'string' ? data.status : 'published' }
}

export async function deleteContent(
  collection: CollectionName,
  slug: string,
): Promise<{ ok: true; slug: string } | { ok: false; error: string }> {
  if (!SLUG_PATTERN.test(slug)) {
    return { ok: false, error: 'Invalid slug.' }
  }

  try {
    await fs.rm(path.join(CONTENT_DIR, collection, `${slug}.md`), { force: true })
  } catch (error) {
    return {
      ok: false,
      error: `Could not delete the entry: ${error instanceof Error ? error.message : 'unknown error'}`,
    }
  }

  revalidatePath('/', 'layout')
  return { ok: true, slug }
}
