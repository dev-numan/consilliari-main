export const premiumPlanCareerGoalsDto = (data) => {
  return {
    career_goals: data.map((goal) => ({
      id: goal.id,
      goal_heading: goal.goal_heading || "",
      goal_description: goal.goal_description || "",
      goal_progress: goal.goal_progress || "0",
      goal_completion_status: goal.goal_completion_status || false,
      goal_deadline: goal.goal_deadline || null,
      milestones: goal.milestones || [],
      updated_at: goal.updated_at,
    })),
  };
};

export const freePlanCareerGoalsDto = (data) => {
  return {
    career_goals: data.map((goal) => ({
      id: goal.id,
      goal_heading: goal.goal_heading || "",
      goal_description: goal.goal_description || "",
      goal_progress: goal.goal_progress || "0",
      goal_completion_status: goal.goal_completion_status || false,
      goal_deadline: goal.goal_deadline || null,
      milestones:
        goal.milestones?.map((milestone) => ({
          milestone_id: milestone.milestone_id,
          milestone_completion_status: milestone.milestone_completion_status,
        })) || [],
      updated_at: goal.updated_at,
    })),
  };
};
