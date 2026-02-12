import { z } from 'zod';

export const ScrapeTaskSchema = z.object({
  // Fix 1: Use z.string().uuid() - the warning suggested z.uuid() 
  // but usually z.string().uuid() is standard unless using specific standalones.
  targetId: z.string().uuid(),
  
  // Fix 2: Use z.string().url()
  url: z.string().url(),
  
  engine: z.enum(['STATIC', 'DYNAMIC', 'PROTECTED']),
  
  // Fix 3: z.record() now expects the KEY type and the VALUE type explicitly
  // We want: Keys are strings, Values are strings
  selectors: z.record(z.string(), z.string())
});

export type ScrapeTask = z.infer<typeof ScrapeTaskSchema>;