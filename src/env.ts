import { z } from 'zod';

const schema = z.object({
    BOT_TOKEN: z.string('BOT_TOKEN is required').min(1),
    BOT_ID: z.string('BOT_ID is required').min(1),
    GUILD_ID: z.string().optional(),
    OWNERS_ID: z
        .string('OWNERS_ID is required')
        .transform((value) =>
            value
                .split(',')
                .map((id) => id.trim())
                .filter(Boolean)
        )
        .refine((ids) => ids.length > 0, 'OWNERS_ID is required')
});

export const env = schema.parse(process.env);
