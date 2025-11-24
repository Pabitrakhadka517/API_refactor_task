import { z } from "zod";

export const CreateUserDTO = z.object({
  id: z.string(),
  username: z.string(),
  email: z.string().email(),
  name: z.string(),
  age: z.number().optional(),
});

export const UpdateUserDTO = z.object({
  username: z.string(),
  email: z.string().email(),
  name: z.string(),
  age: z.number().optional(),
});

export type CreateUserInput = z.infer<typeof CreateUserDTO>;
export type UpdateUserInput = z.infer<typeof UpdateUserDTO>;
