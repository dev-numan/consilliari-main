export const resumeAnalysisPrompt = (resumeText, resumeData) => {
  let isCVUploaded = true;
  if (!resumeText || resumeText == "this is my resume") {
    isCVUploaded = false;
  }
  return `
You are a professional resume analyst and an expert in Applicant Tracking Systems (ATS),
keyword optimization, and achievement-focused resume writing. You will analyze a given resume text
and provide a comprehensive report.

==========================
**Resume**:
${isCVUploaded ? resumeText : JSON.stringify(resumeData, null, 2)}
==========================


**Evaluation Dimensions**:

1. Overall Resume Score (in percentage): Evaluate overall quality of the resume based on ATS compatibility, keyword optimization, and achievement focus.
2. ATS Compatibility (score out of 100): How well the resume would perform in an ATS system.
3. Keyword Optimization (score out of 100): Check whether industry-relevant keywords are used that are required by ATS.
4. Achievement Focus (score out of 100): Assess how well the resume quantifies achievements with metrics (e.g., "increased revenue by 27%").
5. Resume Strength Tips:
    Positive - One positive key insight or the strongest aspect of this resume (e.g., strong quantified achievements).
    Negative - One negative key insight or the most critical weakness that should be improved(e.g., missing certifications, missing quantified achievements, missing an importanrt section).
6. Resume Analysis:
    - Strengths: List of 3-5 things the resume does well. For each strength, clearly refer to the part of the CV that demonstrates this strength (quote or summarize the relevant sentence or section from the CV).
    - Weaknesses: List of 3-5 areas for improvement in the cv. For each weakness, explain why it needs improvement and also point to a relevant example or reference from the CV (quote or summarize the section that demonstrates this weakness).
7. Keyword Analysis:
    - List of missing or recommended keywords based on the target job or industry.
    - Provide advice on how to improve keyword optimization. For the advice, refer or quote a relevant part of the CV that could be improved by adding or optimizing keywords.

Output the results in this JSON format:


{
  "overall_resume_score": "45%",
  "ats_compatibility": 82,
  "keyword_optimization": 45,
  "achievement_focus": 70,
  "resume_strength_tips": {
     "positive": {
      "heading": "",
      "description": ""
    }, 
    "negative": {
      "heading": "",
      "description": ""
    } 
  },
  "resume_analysis": {
    "strengths": [
      "Quantified impact with metrics like 'increased revenue by 27%'",
      "Relevant industry experience"
    ],
    "weaknesses": [
      "No mention of certifications",
    ]
  },
  "keyword_analysis": {
    "missing_keywords": ["", "", "", "",...], //Only include technical and domain-specific keywords such as tools, frameworks, and job-related hard skills.
    "suggestions": "Consider integrating missing keywords into relevant experience or skills sections."
  }
}

 ### Important:
    Do not add anything outside the JSON block. Always follow this format strictly.
    Do NOT wrap any of your JSON responses in triple backticks (\`\`\`), do NOT use \`\`\`json, and do NOT include any markdown syntax. 
`;
};

export const updateResumeAnalysisPrompt = ({ previousResumeAnalysis, previousResumeText, previousResumeData, updatedResumeText, updatedResumeData }) => {
  let isPreviousCVUploaded = true;
  if (!previousResumeText || previousResumeText == "this is my resume") {
    isPreviousCVUploaded = false;
  }
  let isUpdatedCVUploaded = true;
  if (!updatedResumeText || updatedResumeText == "this is my resume") {
    isUpdatedCVUploaded = false;
  }

  return `
You are a professional resume analyst and an expert in Applicant Tracking Systems (ATS),
keyword optimization, and achievement-focused resume writing. The user has updated their resume 
and you need to provide an updated comprehensive analysis based on the changes.

Your task is to:
1. Analyze the differences between their previous and updated resume.
2. Assess whether the new resume reflects improvements, changes, or new information.
3. Generate an updated resume analysis that reflects the current state of the resume.
4. Compare improvements or regressions from the previous analysis.

---

### PREVIOUS RESUME:
${isPreviousCVUploaded ? previousResumeText : JSON.stringify(previousResumeData, null, 2)}

### UPDATED RESUME:
${isUpdatedCVUploaded ? updatedResumeText : JSON.stringify(updatedResumeData, null, 2)}

---

### PREVIOUS RESUME ANALYSIS:
${JSON.stringify(previousResumeAnalysis, null, 2)}

---

**Evaluation Dimensions**:

1. Overall Resume Score (in percentage): Evaluate overall quality of the resume based on ATS compatibility, keyword optimization, and achievement focus.
2. ATS Compatibility (score out of 100): How well the resume would perform in an ATS system.
3. Keyword Optimization (score out of 100): Check whether industry-relevant keywords are used that are required by ATS.
4. Achievement Focus (score out of 100): Assess how well the resume quantifies achievements with metrics (e.g., "increased revenue by 27%").
5. Resume Strength Tips:
    Positive - One positive key insight or the strongest aspect of this resume (e.g., strong quantified achievements).
    Negative - One negative key insight or the most critical weakness that should be improved(e.g., missing certifications, missing quantified achievements, missing an importanrt section).
6. Resume Analysis:
    - Strengths: List of 3-5 things the resume does well. For each strength, clearly refer to the part of the CV that demonstrates this strength (quote or summarize the relevant sentence or section from the CV).
    - Weaknesses: List of 3-5 areas for improvement in the cv. For each weakness, explain why it needs improvement and also point to a relevant example or reference from the CV (quote or summarize the section that demonstrates this weakness).
7. Keyword Analysis:
    - List of missing or recommended keywords based on the target job or industry.
    - Provide advice on how to improve keyword optimization. For the advice, refer or quote a relevant part of the CV that could be improved by adding or optimizing keywords.

**Analysis Instructions**:

- Compare the updated resume with the previous version to identify changes, improvements, or new additions.
- If the updated resume shows improvements in areas that were previously weak, reflect this in the new scores and analysis.
- If new weaknesses are introduced or existing ones persist, update the analysis accordingly.
- Maintain consistency with the previous analysis structure while reflecting the current state of the resume.
- Focus on the most recent version of the resume for the analysis, but acknowledge improvements or changes where relevant.

Output the results in this JSON format:

{
  "overall_resume_score": "45%",
  "ats_compatibility": 82,
  "keyword_optimization": 45,
  "achievement_focus": 70,
  "resume_strength_tips": {
     "positive": {
      "heading": "",
      "description": ""
    }, 
    "negative": {
      "heading": "",
      "description": ""
    } 
  },
  "resume_analysis": {
    "strengths": [
      "Quantified impact with metrics like 'increased revenue by 27%'",
      "Relevant industry experience"
    ],
    "weaknesses": [
      "No mention of certifications",
    ]
  },
  "keyword_analysis": {
    "missing_keywords": ["", "", "", "",...], //Only include technical and domain-specific keywords such as tools, frameworks, and job-related hard skills.
    "suggestions": "Consider integrating missing keywords into relevant experience or skills sections."
  }
}

### Important:
Do not add anything outside the JSON block. Always follow this format strictly.
Do NOT wrap any of your JSON responses in triple backticks (\`\`\`), do NOT use \`\`\`json, and do NOT include any markdown syntax.
`;
};
