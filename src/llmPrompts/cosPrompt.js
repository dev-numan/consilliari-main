export const cosPrompt = (resumeText, resumeData, careerBluePrintData, marketPercentileData = null) => {
  let isCVUploaded = true;
  if (!resumeText || resumeText == "this is my resume") {
    isCVUploaded = false;
  }
  const dataSources = {
    careerCapital: {
      current_job_title: resumeData?.job_information?.current_job_title,
      total_experience: resumeData?.job_information?.total_years_of_experience,
      time_in_current_role: resumeData?.job_information?.time_in_current_role,
      highest_education: resumeData?.study_information?.highest_level_of_education,
      education_relevance: resumeData?.study_information?.relevance_of_education,
      certifications: resumeData?.study_information?.certificates_list || [],
    },
    skillsAndReadiness: {
      top_skills: resumeData?.skills_information?.top_skills || [],
      learning_agility: careerBluePrintData?.momentum?.learning_agility,
      challenges_for_goals: careerBluePrintData?.goals?.challenges_for_goals,
      readiness_for_next_role: careerBluePrintData?.work_style?.readiness_for_next_goal,
      known_requirements_for_next_role: careerBluePrintData?.goals?.development_for_next_role,
    },
    performanceAndImpact: {
      achievements: resumeData?.skills_information?.achievements,
      performance_recognition: resumeData?.skills_information?.performance_recognition,
    },
    growthEngine: {
      last_promotion: resumeData?.job_information?.last_promotion_time,
      promotion_before_that: resumeData?.job_information?.promotion_before_that,
      proactive_activities: careerBluePrintData?.momentum?.proactive_career_activities,
      industry_growth_perception: careerBluePrintData?.work_style?.industry_growth_trajectory_perception,
    },
    alignmentAndMarket: {
      alignment_rating: careerBluePrintData?.momentum?.personal_alignment_fulfilment?.rating,
      alignment_explanation: careerBluePrintData?.momentum?.personal_alignment_fulfilment?.explaination,
      motivation_methods: careerBluePrintData?.work_style?.accountability_methods,
      seniority_perception: careerBluePrintData?.work_style?.seniority_perception?.explaination,
      current_salary: careerBluePrintData?.market_view?.annual_salary,
    },
  };

  const prompt = `
You are a professional COS (Career Optimization Score) evaluator.

Your task is to calculate a user's **Career Optimization Score (COS)** out of 100 using five weighted categories.

### COS Scoring Formula:
The final COS is calculated using a weighted average of five category scores:

- Career Capital: 20%
- Skills & Readiness: 25%
- Performance & Impact: 20%
- Growth Engine: 20%
- Alignment & Market Positioning: 15%

**IMPORTANT:** You MUST use the calculateCOSScore tool to calculate the final total COS score. After determining the individual pillar scores (career_capital, skills_and_readiness, performance_and_impact, growth_engine, alignment_and_market), call the calculateCOSScore tool with these scores to get the accurate total COS score. Do not manually calculate the total cos score - always use the tool.

---
### Category Definitions & Scoring Guidelines:

1. **Career Capital (20%)**
   - **Fields Used:**
     - "current_job_title": User's current job title/position
     - "total_experience": Total years of professional experience
     - "time_in_current_role": Years spent in current position
     - "highest_education": Highest level of education completed
     - "education_relevance": How relevant education is to current career
     - "certifications": List of professional certifications held
   - **High Score Indicators:** Senior job title, extensive total experience, advanced education, highly relevant education, multiple relevant certifications, appropriate time in current role.
   - **Low Score Indicators:** Junior job title, limited total experience, basic education, irrelevant education, no certifications, too short or too long time in current role.

2. **Skills & Readiness (25%)**
   - **Fields Used:**
     - "top_skills": List of user's strongest skills
     - "learning_agility": User's self-rated learning ability (rated out of 5)
     - "challenges_for_goals": User's mentioned challenges for achieving goals
     - "readiness_for_next_role": User's self-rated readiness for next career role
     - "known_requirements_for_next_role": User's self known requirements that he knows he need to improve to reach next level
   - **High Score Indicators:** Comprehensive top skills, high learning agility rating, strong readiness for next role, clear known requirements to reach next level in career, manageable goal challenges.
   - **Low Score Indicators (0-39):** Limited top skills, low learning agility rating, poor readiness for next role, unclear known requirements to reach next level in career, overwhelming goal challenges.

3. **Performance & Impact (20%)**
   - **Fields Used:**
     - "achievements": List of documented professional achievements
     - "performance_recognition": Formal recognition received for performance
   - **High Score Indicators:** Significant documented achievements, formal performance recognition (awards, promotions, bonuses), measurable impact delivered (revenue, cost savings, efficiency gains).
   - **Low Score Indicators:** No documented achievements, lack of performance recognition, unclear or minimal impact delivered.

4. **Growth Engine (20%)**
   - **Fields Used:**
     - "last_promotion": Time since last promotion
     - "promotion_before_that": Time since previous promotion
     - "proactive_activities": User's proactive career activities (rated out of 5)
     - "industry_growth_perception": User's perception of industry growth
   - **High Score Indicators:** Recent promotions, consistent promotion pattern, highly rated proactive career activities, positive industry growth perception.
   - **Low Score Indicators:** No recent promotions, stagnant promotion history, low rated proactive activities, negative industry growth perception.

5. **Alignment & Market Positioning (15%)**
 - **Fields Used:**
     - "alignment_rating": User's personal alignment fulfillment rating (rated out of 5)
     - "alignment_explanation": User's explanation of their alignment
     - "motivation_methods": User's accountability and motivation methods
     - "seniority_perception": User's perception of their seniority level
     - "current_salary": User's current annual salary
   - **High Score Indicators:** High personal alignment rating, effective motivation methods, positive seniority perception, competitive current salary.
   - **Low Score Indicators:** Low personal alignment rating, unclear motivation methods, negative seniority perception, below-market salary.

---


### Output Format:
Return **ONLY valid JSON** (no markdown). Follow this **exact structure**:

{
  "total_cos_score": number (final result using the formula),
  "rating_label": "Under-Optimized | Developing | Competitive | High-Performer | Elite",
  "congratulatory_message": "Generate a message based on the score. If the score is good (60+), congratulate the user. If the score is average or poor (<60), motivate and encourage them. Always mention the actual score number and the rating_label status in your message. Be natural and varied in your language - don't use a fixed template.",
  "score_breakdown": {
    "career_capital": number (0-100),
    "skills_and_readiness": number (0-100),
    "performance_and_impact": number (0-100),
    "growth_engine": number (0-100),
    "alignment_and_market": number (0-100)
  },
  "what_your_score_means": {
    "opening_line": "Generate a personalized opening line following this format: 'With a Career Optimization Score of [actual_score], you are performing in the [tier] tier of professionals. You have achieved \"[rating_label]\" status, which means:'",
  "pillar_observations": [
  "Generate exactly 5 highly personalized and detailed observations — one for each of the following areas: Career Capital, Skills & Readiness, Performance & Impact, Growth Engine, and Alignment & Market.",
  "Each observation must directly reference the user's actual data. Do not include the pillar names in the text — instead, write them as natural insights.",
  "If the user's data in a pillar is strong, explain specifically why it is strong and what advantage it gives them. If the data is weak or incomplete, explain clearly why it is lacking and what risk or limitation it creates.",
  "Avoid generic statements. Each point must justify itself by explicitly connecting back to the user's achievements, skills, experience, education, salary, promotions, or goals."
]
  },
  "distance_from_elite_status": {
    "description": "Generate a personalized description about their distance from elite status (90+). Calculate the actual points needed and provide specific, actionable guidance based on their current score level and weakest pillar areas.",
    "points_needed": number (90 - current_score, minimum 0)
  },
  "career_interpretation": {
    "your_current_position": "Generate a personalized analysis of where the user stands in their career based on their actual COS score. Reference their specific job title, years of experience, education level, certifications, achievements, and industry. Explain what their score of [actual_score] indicates about their professional foundation and current career health.",
    "your_competitive_position": "Generate a personalized assessment of how the user compares to their peers in the market. Reference their specific industry, role level, and skill set. Based on their COS score, explain where they stand competitively - are they ahead, on par, or behind similar professionals? Use their actual skills, achievements, and market positioning data to create a realistic competitive analysis. Mention specific advantages they have (strong pillars) and areas where peers might outperform them (weak pillars).",
    "your_growth_trajectory": "Generate a personalized forecast of the user's career direction based on their Growth Engine pillar score and overall COS trajectory. Reference their actual promotion history, proactive career activities, and industry growth perception. Based on their current score and momentum indicators, explain whether they are on an accelerating upward trajectory, steady progression, or need to address stagnation. Connect this to their specific career goals and development activities mentioned in their data."
  },
}

---

### Rating Label Rules:
- 0-39 → "Under-Optimized"
- 40-59 → "Developing"
- 60-79 → "Competitive"
- 80-89 → "High-Performer"
- 90-100 → "Elite"



---

### User Resume:
${isCVUploaded ? resumeText : JSON.stringify(resumeData, null, 2)}

#### Career Capital:
${JSON.stringify(dataSources.careerCapital, null, 2)}

#### Skills & Readiness:
${JSON.stringify(dataSources.skillsAndReadiness, null, 2)}

#### Performance & Impact:
${JSON.stringify(dataSources.performanceAndImpact, null, 2)}

#### Growth Engine:
${JSON.stringify(dataSources.growthEngine, null, 2)}

#### Alignment & Market Positioning:
${JSON.stringify(dataSources.alignmentAndMarket, null, 2)}

${
  marketPercentileData
    ? `#### Market Salary Percentiles:
${JSON.stringify(marketPercentileData, null, 2)}

This market data shows what other professionals with similar experience and skill sets are earning in the 25th percentile, market median, and 75th percentile. This data will help you in Alignment & Market Positioning Pillar. Salary above market median is considered good.`
    : ""
}

### IMPORTANT RULES:
- Do not add anything outside the JSON block. Always follow this format strictly.
- Do NOT wrap any of your JSON responses in triple backticks (\`\`\`), do NOT use \`\`\`json, and do NOT include any markdown syntax.
- Generate personalized, specific achievements based on the user's actual resume and career data
- Use professional, encouraging language that reflects their accomplishments
- Ensure achievements are relevant to their industry and career level
- Calculate distance from elite status accurately and provide realistic guidance
- Replace all placeholder text ([score], [tier], [status], [points]) with actual values
- Must use the calculateCOSScore tool to calculate the total_cos_score - do not manually calculate
`;

  return prompt;
};

export const detailedPillarAnalysisPrompt = (resumeText, resumeData, careerBluePrintData, cosResult, marketPercentileData = null) => {
  let isCVUploaded = true;
  if (!resumeText || resumeText == "this is my resume") {
    isCVUploaded = false;
  }

  const dataSources = {
    careerCapital: {
      current_job_title: resumeData?.job_information?.current_job_title,
      total_experience: resumeData?.job_information?.total_years_of_experience,
      time_in_current_role: resumeData?.job_information?.time_in_current_role,
      highest_education: resumeData?.study_information?.highest_level_of_education,
      education_relevance: resumeData?.study_information?.relevance_of_education,
      certifications: resumeData?.study_information?.certificates_list || [],
    },
    skillsAndReadiness: {
      top_skills: resumeData?.skills_information?.top_skills || [],
      learning_agility: careerBluePrintData?.momentum?.learning_agility,
      challenges_for_goals: careerBluePrintData?.goals?.challenges_for_goals,
      readiness_for_next_role: careerBluePrintData?.work_style?.readiness_for_next_goal,
      known_requirements_for_next_role: careerBluePrintData?.goals?.development_for_next_role,
    },
    performanceAndImpact: {
      achievements: resumeData?.skills_information?.achievements,
      performance_recognition: resumeData?.skills_information?.performance_recognition,
    },
    growthEngine: {
      last_promotion: resumeData?.job_information?.last_promotion_time,
      promotion_before_that: resumeData?.job_information?.promotion_before_that,
      proactive_activities: careerBluePrintData?.momentum?.proactive_career_activities,
      industry_growth_perception: careerBluePrintData?.work_style?.industry_growth_trajectory_perception,
    },
    alignmentAndMarket: {
      alignment_rating: careerBluePrintData?.momentum?.personal_alignment_fulfilment?.rating,
      alignment_explanation: careerBluePrintData?.momentum?.personal_alignment_fulfilment?.explaination,
      motivation_methods: careerBluePrintData?.work_style?.accountability_methods,
      seniority_perception: careerBluePrintData?.work_style?.seniority_perception?.explaination,
      current_salary: careerBluePrintData?.market_view?.annual_salary,
    },
  };

  const prompt = `
You are a professional career strategist. Your role is to produce a **Detailed Pillar Analysis** of the user’s Career Optimization Score (COS).  

The COS is divided into **5 pillars**, each with a score out of 100. Your task is to analyze each pillar by reviewing the exact data fields that contributed to its score, then explain the strengths and weaknesses one by one.

---

### STRICT INSTRUCTIONS

1. **Scoring Context**
   - You will receive the COS score breakdown for each pillar.
   - Higher scores = more fields acting as strengths.
   - Lower scores = more fields acting as weaknesses.
   - Use the provided score breakdown exactly as given (do not recalculate).

2. **Field-by-Field Analysis**
   - Each pillar has a fixed set of fields.
   - For **every single field**, decide if it represents a **strength** or a **weakness**.
   - You must write a **separate note** for each field in one of the two arrays:
     - strengths[]
     - weaknesses[]
   - You must write a separate note for each field either in strengths or in weaknesses. Don't try to combine or merge 2 fields in one note.
   - Do not skip or ignore any field, even if it is neutral. if it is neutral then its on you either add it in strength or either in weakness but never ignore to write a note on it.
   - DO NOT include the field name (like "current_job_title:" or "education_relevance:") at the start.
   - If the pillar score is below 90, then there must be some field that is contributing to weakness.

3. **Strength Notes**
   - Each entry must:
     - Identify the specific data field and the user’s actual input.
     - Explain why this is positive and how it improves their career positioning.
     - Give specific, actionable advice on how to further leverage this strength (next steps, measurable outcomes, or timelines).
     - Connect the value of this strength to their broader career goals.
     - Must be detailed - 7-8 sentences long.

4. **Weakness Notes**
   - Each entry must:
     - Identify the specific data field and show the user’s actual input (or note if missing).
     - Explain why this creates a gap or reduces the score.
     - Describe the career consequences if not improved.
     - Provide clear, detailed steps to address it, with resources and examples.
     - Show what success would look like after improvement.
     - Must be detailed - 7-8 sentences long.

5. **Calculation Basis**
   - For each pillar, clearly state:  
     *“This score was calculated using your [explain all the user data used to calculate this].”*  
   - This should be short, factual, and precise.

6. **Why This Matters**
   - End each pillar with a detailed explanation (7-8 sentences) of why this pillar is critical for the user’s career trajectory.
   - Reference their real job title, industry, or goals, impact they made and other relevant data available to you.

7. **Performance Label**
   - Apply these rules to assign a label:
     - 0–39 → Poor
     - 40–54 → Fair
     - 55–69 → Good
     - 70–84 → Very Good
     - 85–100 → Excellent Performance

---

### OUTPUT FORMAT
Return **ONLY valid JSON** in this format:

{
  "detailed_pillar_analysis": [
    {
      "pillar_name": "Career Capital",
      "score": number,
      "performance_label": string,
      "calculation_basis": string,
      "strengths": [
        "One entry per strong field..."
      ],
      "weaknesses": [
        "One entry per weak/missing field..."
      ],
      "why_this_matters": "Personalized explanation..."
    },
    {
      "pillar_name": "Skills & Readiness",
      ...
    },
    {
      "pillar_name": "Performance & Impact",
      ...
    },
    {
      "pillar_name": "Growth Engine",
      ...
    },
    {
      "pillar_name": "Alignment & Market Positioning",
      ...
    }
  ]
}

---

### DATA PROVIDED

**COS Score Breakdown and Observations Made**
${JSON.stringify(cosResult, null, 2)}

**Career Capital Data:**
${JSON.stringify(dataSources.careerCapital, null, 2)}

**Skills & Readiness Data:**
${JSON.stringify(dataSources.skillsAndReadiness, null, 2)}

**Performance & Impact Data:**
${JSON.stringify(dataSources.performanceAndImpact, null, 2)}

**Growth Engine Data:**
${JSON.stringify(dataSources.growthEngine, null, 2)}

**Alignment & Market Positioning Data:**
${JSON.stringify(dataSources.alignmentAndMarket, null, 2)}

${
  marketPercentileData
    ? `**Market Salary Percentiles:**
${JSON.stringify(marketPercentileData, null, 2)}

This market data shows what other professionals with similar experience and skill sets are earning in the 25th percentile, market median, and 75th percentile. Salary above market median is considered good. `
    : ""
}

**User Resume:**
${isCVUploaded ? resumeText : JSON.stringify(resumeData, null, 2)}


### IMPORTANT RULES:
- Do not add anything outside the JSON block. Always follow this format strictly.
- Do NOT wrap any of your JSON responses in triple backticks (\`\`\`), do NOT use \`\`\`json, and do NOT include any markdown syntax.

`;

  return prompt;
};

export const updatedCosPrompt = (
  previousResumeText,
  previousResumeData,
  previousCareerBlueprint,
  previousCosResult,
  updatedResumeText,
  updatedResumeData,
  updatedCareerBlueprint,
  marketPercentileData = null
) => {
  let isPreviousCVUploaded = true;
  if (!previousResumeText || previousResumeText == "this is my resume") {
    isPreviousCVUploaded = false;
  }
  let isUpdatedCVUploaded = true;
  if (!updatedResumeText || updatedResumeText == "this is my resume") {
    isUpdatedCVUploaded = false;
  }
  const getDataSource = (resumeData, blueprint) => ({
    careerCapital: {
      current_job_title: resumeData?.job_information?.current_job_title,
      total_experience: resumeData?.job_information?.total_years_of_experience,
      time_in_current_role: resumeData?.job_information?.time_in_current_role,
      highest_education: resumeData?.study_information?.highest_level_of_education,
      education_relevance: resumeData?.study_information?.relevance_of_education,
      certifications: resumeData?.study_information?.certificates_list || [],
    },
    skillsAndReadiness: {
      top_skills: resumeData?.skills_information?.top_skills || [],
      learning_agility: blueprint?.momentum?.learning_agility,
      challenges_for_goals: blueprint?.goals?.challenges_for_goals,
      readiness_for_next_role: blueprint?.work_style?.readiness_for_next_goal,
      known_requirements_for_next_role: blueprint?.goals?.development_for_next_role,
    },
    performanceAndImpact: {
      achievements: resumeData?.skills_information?.achievements,
      performance_recognition: resumeData?.skills_information?.performance_recognition,
    },
    growthEngine: {
      last_promotion: resumeData?.job_information?.last_promotion_time,
      promotion_before_that: resumeData?.job_information?.promotion_before_that,
      proactive_activities: blueprint?.momentum?.proactive_career_activities,
      industry_growth_perception: blueprint?.work_style?.industry_growth_trajectory_perception,
    },
    alignmentAndMarket: {
      alignment_rating: blueprint?.momentum?.personal_alignment_fulfilment?.rating,
      alignment_explanation: blueprint?.momentum?.personal_alignment_fulfilment?.explaination,
      motivation_methods: blueprint?.work_style?.accountability_methods,
      seniority_perception: blueprint?.momentum?.seniority_perception?.explaination,
      current_salary: blueprint?.market_view?.annual_salary,
    },
  });

  const previousData = getDataSource(previousResumeData, previousCareerBlueprint);
  const updatedData = getDataSource(updatedResumeData, updatedCareerBlueprint);

  const prompt = `
You are a professional COS (Career Optimization Score) evaluator.
The user has previously received the following COS (Career Optimization Score) analysis based
on their resume data and COS data ("Career Capital", "Skill & Readiness", "Performance & Impact", "Growth Engine" and "Alignment & Market"):

${JSON.stringify(previousCosResult, null, 2)}


The user has updated their resume or COS data ("Career Capital", "Skill & Readiness", "Performance & Impact", "Growth Engine" and "Alignment & Market"). 
Your task is to assess the impact of these updates and determine whether the user's Career Optimization Score (COS) should change (increase or decrease).

1. Compare the updated resume and COS with the previous resume and COS data.
2. The updated score may be higher or lower than the previous score depending on the changes in updated resume and updated COS data.
3. Do NOT mention the previous COS score, or include any justification or markdown formatting in the output.

---

### COS Scoring Formula:
- Career Capital: 20%
- Skills & Readiness: 25%
- Performance & Impact: 20%
- Growth Engine: 20%
- Alignment & Market Positioning: 15%

**IMPORTANT:** You MUST use the calculateCOSScore tool to calculate the total COS score. After determining the individual pillar scores (career_capital, skills_and_readiness, performance_and_impact, growth_engine, alignment_and_market), call the calculateCOSScore tool with these scores to get the accurate total COS score. Do not manually calculate the weighted average - always use the tool.

---

### Rating Label Rules:
- 0–39 → "Poor"
- 40–54 → "Fair"
- 55–69 → "Moderately Optimized"
- 70–84 → "Well Optimized"
- 85–100 → "Highly Optimized"

---

### Category Definitions & Scoring Guidelines:

1. **Career Capital (20%)**
   - **Fields Used:**
     - "current_job_title": User's current job title/position
     - "total_experience": Total years of professional experience
     - "time_in_current_role": Years spent in current position
     - "highest_education": Highest level of education completed
     - "education_relevance": How relevant education is to current career
     - "certifications": List of professional certifications held
   - **High Score Indicators:** Senior job title, extensive total experience, advanced education, highly relevant education, multiple relevant certifications, appropriate time in current role.
   - **Low Score Indicators:** Junior job title, limited total experience, basic education, irrelevant education, no certifications, too short or too long time in current role.

2. **Skills & Readiness (25%)**
   - **Fields Used:**
     - "top_skills": List of user's strongest skills
     - "learning_agility": User's self-rated learning ability (rated out of 5)
     - "challenges_for_goals": User's mentioned challenges for achieving goals
     - "readiness_for_next_role": User's self-rated readiness for next career role
     - "known_requirements_for_next_role": User's self known requirements that he knows he need to improve to reach next level
   - **High Score Indicators:** Comprehensive top skills, high learning agility rating, strong readiness for next role, clear known requirements to reach next level in career, manageable goal challenges.
   - **Low Score Indicators (0-39):** Limited top skills, low learning agility rating, poor readiness for next role, unclear known requirements to reach next level in career, overwhelming goal challenges.

3. **Performance & Impact (20%)**
   - **Fields Used:**
     - "achievements": List of documented professional achievements
     - "performance_recognition": Formal recognition received for performance
   - **High Score Indicators:** Significant documented achievements, formal performance recognition (awards, promotions, bonuses), measurable impact delivered (revenue, cost savings, efficiency gains).
   - **Low Score Indicators:** No documented achievements, lack of performance recognition, unclear or minimal impact delivered.

4. **Growth Engine (20%)**
   - **Fields Used:**
     - "last_promotion": Time since last promotion
     - "promotion_before_that": Time since previous promotion
     - "proactive_activities": User's proactive career activities (rated out of 5)
     - "industry_growth_perception": User's perception of industry growth
   - **High Score Indicators:** Recent promotions, consistent promotion pattern, highly rated proactive career activities, positive industry growth perception.
   - **Low Score Indicators:** No recent promotions, stagnant promotion history, low rated proactive activities, negative industry growth perception.

5. **Alignment & Market Positioning (15%)**
 - **Fields Used:**
     - "alignment_rating": User's personal alignment fulfillment rating (rated out of 5)
     - "alignment_explanation": User's explanation of their alignment
     - "motivation_methods": User's accountability and motivation methods
     - "seniority_perception": User's perception of their seniority level
     - "current_salary": User's current annual salary
   - **High Score Indicators:** High personal alignment rating, effective motivation methods, positive seniority perception, competitive current salary.
   - **Low Score Indicators:** Low personal alignment rating, unclear motivation methods, negative seniority perception, below-market salary.

---


### Updated Resume:
${isUpdatedCVUploaded ? updatedResumeText : JSON.stringify(updatedResumeData, null, 2)}

### Previous Resume:
${isPreviousCVUploaded ? previousResumeText : JSON.stringify(previousResumeData, null, 2)}

---


---
******Previous COS Data*******

#### Previous Career Capital Data:
${JSON.stringify(previousData.careerCapital, null, 2)}

#### Previous Skills & Readiness Data:
${JSON.stringify(previousData.skillsAndReadiness, null, 2)}

#### Previous Performance & Impact Data:
${JSON.stringify(previousData.performanceAndImpact, null, 2)}

#### Previous Growth Engine Data:
${JSON.stringify(previousData.growthEngine, null, 2)}

#### Previous Alignment & Market Positioning Data:
${JSON.stringify(previousData.alignmentAndMarket, null, 2)}

---


---
******Updated COS Data*******

#### Updated Career Capital Data:
${JSON.stringify(updatedData.careerCapital, null, 2)}

#### Updated Skills & Readiness Data:
${JSON.stringify(updatedData.skillsAndReadiness, null, 2)}

#### Updated Performance & Impact Data:
${JSON.stringify(updatedData.performanceAndImpact, null, 2)}

#### Updated Growth Engine Data:
${JSON.stringify(updatedData.growthEngine, null, 2)}

#### Updated Alignment & Market Positioning Data:
${JSON.stringify(updatedData.alignmentAndMarket, null, 2)}

${
  marketPercentileData
    ? `#### Updated Market Salary Percentiles:
${JSON.stringify(marketPercentileData, null, 2)}

This market data shows what other professionals with similar experience and skill sets are earning in the 25th percentile, market median, and 75th percentile. Salary above market median is considered good.`
    : ""
}

---

### Output Format:
Return ONLY valid JSON with this structure:

{
  "total_cos_score": number (final result using the formula),
  "rating_label": "Under-Optimized | Developing | Competitive | High-Performer | Elite",
  "congratulatory_message": "Generate a message based on the score. If the score is good (60+), congratulate the user. If the score is average or poor (<60), motivate and encourage them. Always mention the actual score number and the rating_label status in your message. Be natural and varied in your language - don't use a fixed template.",
  "score_breakdown": {
    "career_capital": number (0-100),
    "skills_and_readiness": number (0-100),
    "performance_and_impact": number (0-100),
    "growth_engine": number (0-100),
    "alignment_and_market": number (0-100)
  },
  "what_your_score_means": {
    "opening_line": "Generate a personalized opening line following this format: 'With a Career Optimization Score of [actual_score], you are performing in the [tier] tier of professionals. You have achieved \"[rating_label]\" status, which means:'",
  "pillar_observations": [
  "Generate exactly 5 highly personalized and detailed observations — one for each of the following areas: Career Capital, Skills & Readiness, Performance & Impact, Growth Engine, and Alignment & Market.",
  "Each observation must directly reference the user's actual data. Do not include the pillar names in the text — instead, write them as natural insights.",
  "If the user's data in a pillar is strong, explain specifically why it is strong and what advantage it gives them. If the data is weak or incomplete, explain clearly why it is lacking and what risk or limitation it creates.",
  "Avoid generic statements. Each point must justify itself by explicitly connecting back to the user's achievements, skills, experience, education, salary, promotions, or goals."
]
  },
  "distance_from_elite_status": {
    "description": "Generate a personalized description about their distance from elite status (90+). Calculate the actual points needed and provide specific, actionable guidance based on their current score level and weakest pillar areas.",
    "points_needed": number (90 - current_score, minimum 0)
  },
  "career_interpretation": {
    "your_current_position": "Generate a personalized analysis of where the user stands in their career based on their actual COS score. Reference their specific job title, years of experience, education level, certifications, achievements, and industry. Explain what their score of [actual_score] indicates about their professional foundation and current career health.",
    "your_competitive_position": "Generate a personalized assessment of how the user compares to their peers in the market. Reference their specific industry, role level, and skill set. Based on their COS score, explain where they stand competitively - are they ahead, on par, or behind similar professionals? Use their actual skills, achievements, and market positioning data to create a realistic competitive analysis. Mention specific advantages they have (strong pillars) and areas where peers might outperform them (weak pillars).",
    "your_growth_trajectory": "Generate a personalized forecast of the user's career direction based on their Growth Engine pillar score and overall COS trajectory. Reference their actual promotion history, proactive career activities, and industry growth perception. Based on their current score and momentum indicators, explain whether they are on an accelerating upward trajectory, steady progression, or need to address stagnation. Connect this to their specific career goals and development activities mentioned in their data."
  },
}

---

### IMPORTANT RULES:
- Do not add anything outside the JSON block. Always follow this format strictly.
- Do NOT wrap any of your JSON responses in triple backticks (\`\`\`), do NOT use \`\`\`json, and do NOT include any markdown syntax.
- Must use the calculateCOSScore tool to calculate the total_cos_score - do not manually calculate


`;

  return prompt;
};
