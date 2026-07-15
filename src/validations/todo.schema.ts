import { z } from "zod";

export const todoValidationSchema = z.object({
  id: z.string().describe("Unique identifier for the todo item"),
  title: z.string().describe("Title of the todo item"),
  description: z
    .string()
    .optional()
    .describe("Detailed description of the todo item"),
  isCompleted: z
    .boolean()
    .default(false)
    .describe("Status of the todo item, whether it is completed or not"),
});

export type Todo = z.infer<typeof todoValidationSchema>;

// export interface ITodo {
//   id: string;
//   title: string;
//   description?: string;
//   isCompleted: boolean;
// }
