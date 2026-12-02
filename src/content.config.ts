import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const difficulty = z.enum(['beginner', 'intermediate', 'advanced']);

// Generated from statistics-for-everyone.md by scripts/build-lessons.mjs
const lessons = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    part: z.string(),
    order: z.number(),
    number: z.string().nullable(),
    difficulty,
    minutes: z.number(),
    playground: z.string().nullable(),
    kind: z.enum(['lesson', 'review', 'reference']),
    sourceHeading: z.string(),
    excerpt: z.string(),
  }),
});

// Hand-written checks for each lesson: the one-line summary, the points to keep, and the quiz.
const option = z.object({ text: z.string(), correct: z.boolean().default(false), why: z.string() });
const quizzes = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/quizzes' }),
  schema: z.object({
    summary: z.string(),
    keyPoints: z.array(z.string()).min(1).max(4),
    questions: z
      .array(
        z.object({
          q: z.string(),
          options: z.array(option).min(2).max(5).refine((o) => o.filter((x) => x.correct).length === 1, 'exactly one correct option'),
        }),
      )
      .default([]),
  }),
});

export const collections = { lessons, quizzes };
