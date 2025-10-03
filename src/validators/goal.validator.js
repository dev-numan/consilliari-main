import { z } from "zod";

export const createGoalSchema = z.object({
  goal_title: z
    .string({
      required_error: "Goal title is required",
      invalid_type_error: "Goal title must be a string",
    })
    .min(1, "Goal title cannot be empty")
    .max(200, "Goal title is too long"),
  goal_description: z
    .string({
      required_error: "Goal description is required",
      invalid_type_error: "Goal description must be a string",
    })
    .min(1, "Goal description cannot be empty")
    .max(1000, "Goal description is too long"),
  goal_deadline: z
    .string({
      invalid_type_error: "Goal deadline must be a string",
    })
    .optional(),

  goal_successpoints: z
    .string({
      invalid_type_error: "Goal success points must be a string",
    })
    .optional(),
});

export const markGoalGeneratedSchema = z.object({
  goal_id: z.coerce
    .number({
      required_error: "Goal ID is required",
      invalid_type_error: "Goal ID must be a number",
    })
    .min(1, "Goal ID must be a positive number"),
});
