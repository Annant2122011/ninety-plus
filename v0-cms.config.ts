import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export const POSITIONS = [
  'GK',
  'LB',
  'CB',
  'RB',
  'CDM',
  'CM',
  'CAM',
  'LM',
  'RM',
  'LW',
  'RW',
  'ST',
] as const

export const PROGRAMS = [
  'Base',
  'Gold',
  'Rare',
  'Icon',
  'Hero',
  'TOTS',
  'TOTY',
  'Event',
] as const

export const FORMATIONS = ['4-3-3', '4-2-3-1', '4-4-2', '3-5-2'] as const

export const NEWS_CATEGORIES = ['Update', 'Event', 'Market', 'Esports', 'Guide'] as const

const stat = () => z.number().int().min(1).max(99)

export default defineConfig({
  collections: {
    news: defineCollection({
      label: 'News',
      schema: defaultSchema.extend({
        category: z.enum(NEWS_CATEGORIES).default('Update'),
        author: z.string().default('NINETY+ Desk'),
        featured: z.boolean().default(false),
      }),
    }),
    players: defineCollection({
      label: 'Players',
      titleField: 'name',
      sortBy: 'ovr',
      sortOrder: 'desc',
      schema: z.object({
        name: z.string().min(1),
        position: z.enum(POSITIONS),
        ovr: stat(),
        program: z.enum(PROGRAMS).default('Base'),
        club: z.string().min(1),
        nation: z.string().min(1),
        pace: stat(),
        shooting: stat(),
        passing: stat(),
        dribbling: stat(),
        defending: stat(),
        physical: stat(),
        skillMoves: z.number().int().min(1).max(5).default(3),
        weakFoot: z.number().int().min(1).max(5).default(3),
        playerId: z.number().int().positive().optional(),
        alternatePositions: z.array(z.string()).default([]),
        league: z.string().optional(),
        gender: z.enum(["Men's Football", "Women's Football"]).optional(),
        preferredFoot: z.enum(['Left', 'Right']).optional(),
        heightCm: z.number().nullable().optional(),
        weightKg: z.number().nullable().optional(),
        birthdate: z.string().nullable().optional(),
        playstyles: z.array(z.string()).default([]),
        attributes: z.record(z.string(), z.number()).default({}),
        edition: z.string().default('fc27'),
        snapshotDate: z.string().optional(),
        portraitUrl: z.string().url().optional(),
        portraitSource: z.string().optional(),
        price: z.string().optional(),
        featured: z.boolean().default(false),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
    events: defineCollection({
      label: 'Events',
      sortBy: 'startDate',
      sortOrder: 'desc',
      schema: z.object({
        title: z.string().min(1),
        kind: z.enum(['Promo', 'Tournament', 'Pass', 'Event']).default('Event'),
        startDate: fields.date(),
        endDate: fields.date().optional(),
        summary: fields.textarea(),
        rewards: fields.markdown().optional(),
        featured: z.boolean().default(false),
        status: z.enum(['draft', 'published']).default('published'),
        image: fields.image().optional(),
      }),
    }),
    codes: defineCollection({
      label: 'Redeem codes',
      body: false,
      titleField: 'reward',
      sortBy: 'added',
      sortOrder: 'desc',
      schema: z.object({
        code: z.string().min(3),
        reward: z.string().min(1),
        state: z.enum(['active', 'expired']).default('active'),
        added: fields.date(),
        expires: fields.date().optional(),
        note: z.string().optional(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
    lineups: defineCollection({
      label: 'Lineups',
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        formation: z.enum(FORMATIONS).default('4-3-3'),
        active: z.boolean().default(true),
        notes: fields.textarea().optional(),
        slots: z
          .array(
            z.object({
              player: z.string().min(1),
              ovr: z.number().int().min(1).max(99),
              note: z.string().optional(),
            }),
          )
          .default([]),
        bench: z.array(z.string()).default([]),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
    site: defineCollection({
      label: 'Site info',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        tagline: z.string(),
        season: z.string(),
        seasonEnds: fields.date().optional(),
        announcement: z.string().optional(),
        pinnedCode: z.string().optional(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
