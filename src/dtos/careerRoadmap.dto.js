export const premiumPlanCareerRoadmapDto = (data) => {
  return {
    career_roadmap:
      data.career_roadmap?.map((step) => ({
        role: step.role,
        step: step.step,
        type: step.type,
        goals: step.goals || [],
      })) || [],
  };
};

export const freePlanCareerRoadmapDto = (data) => {
  return {
    career_roadmap:
      data.career_roadmap?.map((step) => ({
        role: step.role,
        step: step.step,
        type: step.type,
        goals:
          step.goals?.map((goal) => ({
            goal_id: goal.goal_id,
            goal_title: goal.goal_title,
            goal_due_date: goal.goal_due_date,
          })) || [],
      })) || [],
  };
};
