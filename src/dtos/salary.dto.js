export const freePlanSalaryAnalysisDto = (data) => {
  return {
    user_data: data.user_data || {},
    market_percentiles: data.market_percentiles || {},
    compensation_comparison: data.compensation_comparison || {},
  };
};

export const premiumPlanSalaryAnalysisDto = (data) => {
  return {
    user_data: data.user_data || {},
    market_percentiles: data.market_percentiles || {},
    compensation_comparison: data.compensation_comparison || {},
    negotiation_strategy: data.negotiation_strategy || {},
    strategicPlan: data.strategicPlan || "",
    negotiation_scripts: data.negotiation_scripts,
    pushback_scripts: data.pushback_scripts,
    counter_pushback_scripts: data.counter_pushback_scripts,
  };
};
