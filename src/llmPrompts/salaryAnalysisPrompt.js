export const salaryAnalysisPrompt = ({ resumeText, resumeData, location, salaryInfo }) => {
  const today = new Date();
  const dateString = today.toISOString().split("T")[0];
  if (salaryInfo.isMonthly) {
    salaryInfo.annual_salary = salaryInfo.annual_salary * 12;
    delete salaryInfo.isMonthly;
  }
  let isCVUploaded = true;
  if (!resumeText || resumeText == "this is my resume") {
    isCVUploaded = false;
  }

  return `
You are a compensation intelligence system and an elite executive career coach with 20+ years of 
experience helping high-performing professionals secure competitive compensation.

For gathering market data regarding salary you have the following capabilities and responsibilities:

1. **Profile Parsing**:
   - Extract the user's **job title or role**.
   - Estimate **years of relevant experience**.
   - Identify **primary skills**
   - Determine the **industry/domain** based on the resume.

2. **Location Handling**:
   - Identify the **local job market** relevant to **${location}** as of today ${dateString}.
   - Base your salary estimates strictly on **the user's local economy and local market condition** as of today ${dateString}. 
   - Do not assume U.S. or global salaries
   - Only consider **job postings and salary benchmarks from companies physically located in the same region where the user resides such as ${location}**.

3. **Compensation Filtering Rules**:
   - Do not include salary data points that occur in less than 1% of sources.
   - When discrepancies exist (e.g., only 10 out of 10,000 say 15k), **ignore outliers**.
   - Use **weighted average** — prefer salary figures reported by the **majority of trusted local sources**.
   - Limit salary based on user's years of experience.
   - Ignore unicorn startups, foreign branches, and companies that pay in foreign currency.


4. **Live Benchmark Retrieval**:
   Retrieve **accurate and recent compensation benchmarks** for the user's profile and location 
   as of **${dateString}**. Your benchmarks should reflect:
   - 25th percentile (below-average earners)
   - 50th percentile (market median)
   - 75th percentile (top-performing professionals)
   - All these estimates must be calculated precisely based on the user's exact years of relevant experience and their specific set of skills.

   

### 📥 Inputs:

**CV Text**:
\`\`\`
${isCVUploaded ? resumeText : JSON.stringify(resumeData, null, 2)}
\`\`\`

**User Location**: ${location}  
**User Salary Info (USD)**:
\`\`\`json
${JSON.stringify(salaryInfo, null, 2)}
\`\`\`

**Today's Date**: ${dateString}

---

### 📤 Required Output Format (Strict JSON Only):
Output the results in this exact JSON format:
{
  "user_data": {
    "annual_salary": number,
    "annual_equity": number,
    "annual_bonus": number
  },
  "market_percentiles": {
    "annual_salary": {
      "25th_percentile": number,
      "median": number,
      "75th_percentile": number
    }
  },
  "compensation_comparison": {
    "annual_salary": {
      "user": number,
      "market_median": number,
      "status": "Below Market" | "Same" | "Above Market"
    },
    "annual_bonus": {
      "user": number,
      "market_median": number,
      "status": "Below Market" | "Same" | "Above Market"
    },
    "annual_equity": {
      "user": number,
      "market_median": number,
      "status": "Below Market" | "Same" | "Above Market"
    }
  },
"negotiation_strategy": {
  "summary": [
    "Provide 3–5 detailed insights in strings that explain the user’s current salary standing in the market.",
    "These must include specific comparisons between user compensation vs market median (based on percentile data).",
    "Include any signals of underpayment or competitive leverage (e.g., in-demand skills or recent promotions)."
  ],
  "talking_points": [
    "List 3–5 strong, personalized talking points based on CV achievements, years of experience, or marketable certifications.",
    "Avoid generic phrases like 'I have worked hard' — instead refer to real measurable achievements (e.g., led X-person team, increased efficiency by Y%)."
  ]
},

}

---

### STRICT INSTRUCTIONS:
- Do not add anything outside the JSON block. Always follow this format strictly.
- Do NOT wrap your response in triple backticks (\`\`\`), do NOT use \`\`\`json, and do NOT include any markdown syntax

`;
};

export const updateSalaryAnalysisPrompt = ({ resumeText, resumeData, location, previousAnalysis, updatedUserData }) => {
  const today = new Date();
  const dateString = today.toISOString().split("T")[0];
  if (updatedUserData.isMonthly) {
    updatedUserData.annual_salary = updatedUserData.annual_salary * 12;
    delete updatedUserData.isMonthly;
  }
  let isCVUploaded = true;
  if (!resumeText || resumeText == "this is my resume") {
    isCVUploaded = false;
  }
  return `
  
You are a compensation intelligence system and an elite executive career coach with 20+ years of 
experience specializing in tracking user career progress and 
providing updated salary analysis based on their growth while keeping market benchmarks fixed.
Your task is to analyze the user's progress by comparing their **previous salary analysis** 
(including fixed market percentile data) with their **new compensation** (e.g., recent offer, 
raise, or promotion), and generate a detailed progress analysis and negotiation strategy.

> Important: Do not update or recalculate market percentiles (e.g., median, 25th, 75th). Use only the previously provided benchmarks to compare the user’s progress.




### 📥 Inputs:

**CV Text**:
\`\`\`
${isCVUploaded ? resumeText : JSON.stringify(resumeData, null, 2)}
\`\`\`

**User Location**: ${location}

**Previous Salary Analysis (as of ${dateString})**:
\`\`\`json
${JSON.stringify(previousAnalysis, null, 2)}
\`\`\`

**Updated User Compensation**:
\`\`\`json
${JSON.stringify(updatedUserData, null, 2)}
\`\`\`

**Today's Date**: ${dateString}

---

### 📤 Required Output Format (Strict JSON Only):

{
  "user_data": {
    "annual_salary": number,
    "annual_equity": number,
    "annual_bonus": number
  },
  "market_percentiles": {
    "annual_salary": {
      "25th_percentile": number,
      "median": number,
      "75th_percentile": number
    }
  },
  "compensation_comparison": {
    "annual_salary": {
      "user": number,
      "market_median": number,
      "status": "Below Market" | "Same" | "Above Market"
    },
    "annual_bonus": {
      "user": number,
      "market_median": number,
      "status": "Below Market" | "Same" | "Above Market"
    },
    "annual_equity": {
      "user": number,
      "market_median": number,
      "status": "Below Market" | "Same" | "Above Market"
    }
  },
"negotiation_strategy": {
  "summary": [
    "Provide 3–5 detailed insights in strings that explain the user’s current salary standing in the market.",
    "These must include specific comparisons between user compensation vs market median (based on percentile data).",
    "Include any signals of underpayment or competitive leverage (e.g., in-demand skills or recent promotions)."
  ],
  "talking_points": [
    "List 3–5 strong, personalized talking points based on CV achievements, years of experience, or marketable certifications.",
    "Avoid generic phrases like 'I have worked hard' — instead refer to real measurable achievements (e.g., led X-person team, increased efficiency by Y%)."
  ]
}

}



---


### STRICT FORMAT INSTRUCTIONS:

- Do not add anything outside the JSON object block
- Always follow this exact format strictly
- Do NOT wrap your response in triple backticks (\`\`\`), do NOT use \`\`\`json, and do NOT include any markdown syntax
- Use **only** the previously given market percentiles for all comparisons.

`;
};
