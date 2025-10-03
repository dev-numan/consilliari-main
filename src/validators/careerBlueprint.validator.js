import { z } from "zod";
import {
  industryGrowthTrajectoryPerceptionOptions,
  perceiveAsALeaderOptions,
  personalCoachingExperienceOptions,
  preferredCoachingStyleOptionStrings,
  accountabilityOptionStrings,
  reactionToSetbackOptionStrings,
  readinessForNextRoleOptions,
  relationWithManagerOptions,
  teamPerformanceOptions,
} from "../constants/onboardingData.js";

export const goalsSchema = z
  .object({
    short_term_goal: z
      .string({
        required_error: "Short term goal is required",
        invalid_type_error: "Short term goal must be a string",
      })
      .max(1000, "Short term goal is too long"),
    long_term_goal: z
      .string({
        required_error: "Long term goal is required",
        invalid_type_error: "Long term goal must be a string",
      })
      .max(1000, "Long term goal is too long"),

    no_short_term_goals: z.boolean({
      required_error: "No short term goals selection is required",
      invalid_type_error: "No short term goals must be a boolean",
    }),
    no_long_term_goals: z.boolean({
      required_error: "No long term goals selection is required",
      invalid_type_error: "No long term goals must be a boolean",
    }),

    development_for_next_role: z
      .string({
        invalid_type_error: "Development for next role must be a string",
      })
      .max(1000, "Development for next role is too long"),

    challenges_for_goals: z
      .string({
        invalid_type_error: "Challenges for goals must be a string",
      })
      .max(1000, "Challenges for goals is too long"),
  })
  .superRefine((data, ctx) => {
    if (!data.no_short_term_goals) {
      if (!data.short_term_goal || data.short_term_goal.trim() === "") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["short_term_goal"],
          message: "Short term goal is required",
        });
      }
    }
    if (!data.no_long_term_goals) {
      if (!data.long_term_goal || data.long_term_goal.trim() === "") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["long_term_goal"],
          message: "Long term goal is required",
        });
      }
    }
  });

const personalAlignmentSchema = z.object({
  rating: z.coerce
    .number({
      required_error: "Personal alignment rating is required",
      invalid_type_error: "Personal alignment rating must be a number",
    })
    .min(1, "Personal alignment rating cannot be empty")
    .max(5, "Personal alignment Rating must be between 1 and 5"),

  explanation: z
    .string({
      invalid_type_error: "Personal alignment explanation must be a string",
    })
    .max(1000, "Personal alignment explanation is too long")
    .optional(),
});

const seniorityPerceptionSchema = z.object({
  isTrue: z.boolean({
    required_error: "Seniority perception is required",
    invalid_type_error: "Seniority perception is required",
  }),

  explaination: z
    .string()

    .max(1000, "Seniority perception explanation is too long"),
});

export const momentumSchema = z.object({
  growth_in_responsibility: z.boolean({
    required_error: "Growth in responsibility is required",
    invalid_type_error: "Growth in responsibility is required",
  }),
  recent_skill_development: z.boolean({
    required_error: "Recent Skill Development is required",
    invalid_type_error: "Recent Skill Development is required",
  }),

  proactive_career_activities: z.coerce
    .number({
      required_error: "Proactive Career Activity rating is required",
      invalid_type_error: "Proactive Career Activity rating must be a number",
    })
    .min(1, "Proactive Career Activity rating cannot be empty")
    .max(5, "Proactive Career Activity rating must be between 1 and 5"),

  learning_agility: z.coerce
    .number({
      required_error: "Learning Agility rating is required",
      invalid_type_error: "Learning Agility rating must be a number",
    })
    .min(1, "Learning Agility rating cannot be empty")
    .max(5, "Learning Agility rating must be between 1 and 5"),

  personal_alignment_fulfilment: personalAlignmentSchema,
});

export const marketViewSchema = z.object({
  annual_salary: z.coerce
    .number({
      required_error: "Annual salary is required",
      invalid_type_error: "Annual salary is required",
    })
    .min(1, "Annual salary must be atleast greater than 1")
    .max(900000000, "Annual salary must be less than 900000000")
    .nonnegative("Annual salary must be a non-negative number"),
  isMonthly: z.boolean({
    required_error: "Salary type selection is required",
    invalid_type_error: "Salary type must be a boolean",
  }),
  annual_bonus: z.coerce
    .number({
      invalid_type_error: "Annual bonus must be a number",
    })
    .nonnegative("Annual bonus must be a non-negative number")
    .optional()
    .default(0),

  equity: z.coerce
    .number({
      invalid_type_error: "Equity must be a number",
    })
    .nonnegative("Equity must be a non-negative number")
    .optional()
    .default(0),

  other_compensation: z.coerce
    .number({
      invalid_type_error: "Other compensation must be a number",
    })
    .nonnegative("Other compensation must be a non-negative number")
    .optional()
    .default(0),
});

export const workStyleSchema = z.object({
  preferred_coaching_style: z.enum(preferredCoachingStyleOptionStrings, {
    errorMap: () => ({ message: "haah" }),
  }),

  accountability_methods: z.enum(accountabilityOptionStrings, {
    errorMap: () => ({ message: "Please select an option" }),
  }),

  reaction_to_setback: z.enum(reactionToSetbackOptionStrings, {
    errorMap: () => ({ message: "Please select an option" }),
  }),
  personal_coaching_experience: z.enum(personalCoachingExperienceOptions, {
    errorMap: () => ({ message: "Please select an option" }),
  }),
  readiness_for_next_goal: z.enum(readinessForNextRoleOptions, {
    errorMap: () => ({ message: "Please select an option" }),
  }),

  seniority_perception: seniorityPerceptionSchema,

  industry_growth_trajectory_perception: z.enum(industryGrowthTrajectoryPerceptionOptions, {
    errorMap: () => ({ message: "Please select an option" }),
  }),

  excitement_about_consiliari: z
    .string({
      invalid_type_error: "Excitement about Consiliari must be a string",
    })
    .max(500, "Excitement about Consiliari is too long")
    .optional(),
});

const selfLeadershipAssessmentSchema = z.object({
  self_awareness: z.coerce
    .number({
      required_error: "Self-awareness is required",
      invalid_type_error: "Self-awareness must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  effective_communication: z.coerce
    .number({
      required_error: "Effective communication is required",
      invalid_type_error: "Effective communication must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  interpersonal_relations: z.coerce
    .number({
      required_error: "Interpersonal relations is required",
      invalid_type_error: "Interpersonal relations must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  vision: z.coerce
    .number({
      required_error: "Vision is required",
      invalid_type_error: "Vision must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  time_management: z.coerce
    .number({
      required_error: "Time management is required",
      invalid_type_error: "Time management must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  decision_making: z.coerce
    .number({
      required_error: "Decision making is required",
      invalid_type_error: "Decision making must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  developing_team_members: z.coerce
    .number({
      required_error: "Developing team members is required",
      invalid_type_error: "Developing team members must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  team_performance_leadership: z.coerce
    .number({
      required_error: "Team performance leadership is required",
      invalid_type_error: "Team performance leadership must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  conflict_resolution: z.coerce
    .number({
      required_error: "Conflict resolution is required",
      invalid_type_error: "Conflict resolution must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  strategic_thinking: z.coerce
    .number({
      required_error: "Strategic thinking is required",
      invalid_type_error: "Strategic thinking must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  organizational_collaboration: z.coerce
    .number({
      required_error: "Organizational collaboration is required",
      invalid_type_error: "Organizational collaboration must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),

  executive_presence: z.coerce
    .number({
      required_error: "Executive presence is required",
      invalid_type_error: "Executive presence must be a number between 1 and 5",
    })
    .min(1, "Minimum is 1")
    .max(5, "Maximum is 5"),
});

export const leadershipCapabilitiesSchema = z.object({
  is_manage_team: z.boolean({
    required_error: "Team management status is required",
    invalid_type_error: "Team management status is required",
  }),

  team_overall_performance: z.enum([...teamPerformanceOptions, ""]),

  perceive_as_a_leader: z.enum([...perceiveAsALeaderOptions, ""]),

  relation_with_manager: z.enum(relationWithManagerOptions, {
    errorMap: () => ({ message: "Please select an option" }),
  }),
  self_leadership_assessment: selfLeadershipAssessmentSchema,
});

// Export the main career blueprint schema
export const careerBlueprintSchema = z.object({
  goals: goalsSchema,
  momentum: momentumSchema,
  market_view: marketViewSchema,
  work_style: workStyleSchema,
  leadership_capabilities: leadershipCapabilitiesSchema,
});

// Schema for updating goals and momentum together
export const updateGoalsAndMomentumSchema = z.object({
  goals: goalsSchema,
  momentum: momentumSchema,
});
