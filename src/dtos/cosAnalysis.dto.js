export const freePlanCOSAnalysisDto = (data, cos_pdf_url) => {
  return {
    total_cos_score: data?.total_cos_score || 0,
    rating_label: data?.rating_label || "Not Available",
    score_breakdown: {
      career_capital: data?.score_breakdown?.career_capital || 0,
      skills_and_readiness: data?.score_breakdown?.skills_and_readiness || 0,
      performance_and_impact: data?.score_breakdown?.performance_and_impact || 0,
      growth_engine: data?.score_breakdown?.growth_engine || 0,
      alignment_and_market: data?.score_breakdown?.alignment_and_market || 0,
    },
    congratulatory_message: data?.congratulatory_message || "",
    what_your_score_means: data?.what_your_score_means || "",
    distance_from_elite_status: data?.distance_from_elite_status || "",
    career_interpretation: data?.career_interpretation || "",
    detailed_pillar_analysis: data?.detailed_pillar_analysis || "",
    cos_pdf_url: cos_pdf_url || "",
  };
};

export const premiumPlanCOSAnalysisDto = (data, cos_pdf_url) => {
  return {
    total_cos_score: data?.total_cos_score || 0,
    rating_label: data?.rating_label || "Not Available",
    score_breakdown: {
      career_capital: data?.score_breakdown?.career_capital || 0,
      skills_and_readiness: data?.score_breakdown?.skills_and_readiness || 0,
      performance_and_impact: data?.score_breakdown?.performance_and_impact || 0,
      growth_engine: data?.score_breakdown?.growth_engine || 0,
      alignment_and_market: data?.score_breakdown?.alignment_and_market || 0,
    },
    congratulatory_message: data?.congratulatory_message || "",
    what_your_score_means: data?.what_your_score_means || "",
    distance_from_elite_status: data?.distance_from_elite_status || "",
    career_interpretation: data?.career_interpretation || "",
    detailed_pillar_analysis: data?.detailed_pillar_analysis || "",
    cos_pdf_url: cos_pdf_url || "",
  };
};
