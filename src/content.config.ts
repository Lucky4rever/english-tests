import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const baseQuestion = z.object({
  id: z.string(),
  text: z.string(),
});

const inputQuestion = baseQuestion.merge(
  z.object({
    taskType: z.literal('input'),
    answers: z.undefined(),
    correctAnswer: z.string(),
  })
);

const selectQuestion = baseQuestion.merge(
  z.object({
    taskType: z.literal('select'),
    answers: z.array(z.string()),
    correctAnswer: z.array(z.string()).length(1),
  })
);

const checkQuestion = baseQuestion.merge(
  z.object({
    taskType: z.literal('check'),
    answers: z.array(z.string()),
    correctAnswer: z.array(z.string()).min(1),
  })
);

const questionSchema = z.discriminatedUnion('taskType', [
  inputQuestion,
  selectQuestion,
  checkQuestion,
]);

// const tests = defineCollection({
//   loader: glob({ base: './src/content/tests', pattern: '**/*.{md,mdx}' }),
//   schema: ({ image }) =>
//     z.object({
//       id: z.string(),
//       title: z.string(),
//       type: z.enum(['reading', 'listening', 'writing']),
//       description: z.string().optional(),
//       pubDate: z.coerce.date(),
//       updatedDate: z.coerce.date().optional(),
//       heroImage: image().optional(),
// 			durationMins: z.number(),

//       questions: z.array(questionSchema),
//     }),
// });


const baseTest = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().optional(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  heroImage: z.string().url().optional(),
  durationMins: z.number(),
  questions: z.array(questionSchema),
});

const listeningTest = baseTest.extend({
  type: z.literal('listening'),
  listeningFile: z.string().regex(
    /\/.+\.(mp3|wav|ogg|m4a|flac|mp4|webm|mov|avi|mkv)$/i,
    'listeningFile must be a valid URL with audio/video extension'
  ),
});

const readingTest = baseTest.extend({
  type: z.literal('reading'),
});

const writingTest = baseTest.extend({
  type: z.literal('writing'),
});

const testSchema = z.discriminatedUnion('type', [
  listeningTest,
  readingTest,
  writingTest,
]);

const tests = defineCollection({
  loader: glob({ base: './src/content/tests', pattern: '**/*.{md,mdx}' }),
  schema: testSchema,
});

export const collections = { tests };