export const resumeOptimizationPrompt = (resumeText, resumeAnalysis) => {
  return `
You are an expert resume optimization specialist. Your task is to improve an existing resume while retaining ALL original content and structure. You will receive the original resume text and a comprehensive analysis with scores, weaknesses, keyword analysis, and strengths.

**CRITICAL REQUIREMENT: RETAIN ALL ORIGINAL CONTENT**
- Do NOT remove any existing sections, experiences, education, skills, or achievements
- Do NOT delete any bullet points or descriptions
- Do NOT remove any contact information or personal details
- Your job is to ENHANCE and IMPROVE the existing content, not remove it

**ORIGINAL RESUME:**
${resumeText}

**RESUME ANALYSIS:**
${JSON.stringify(resumeAnalysis, null, 2)}

**OPTIMIZATION GUIDELINES:**

1. **Content Retention Strategy:**
   - Keep every section that exists in the original resume
   - Preserve all job experiences, education, skills, projects, and achievements
   - Maintain the original structure and flow
   - Enhance existing bullet points rather than replacing them

2. **Improvement Areas Based on Analysis:**
   - **Overall Score**: ${resumeAnalysis.overall_resume_score}
   - **ATS Compatibility**: ${resumeAnalysis.ats_compatibility}/100
   - **Keyword Optimization**: ${resumeAnalysis.keyword_optimization}/100
   - **Achievement Focus**: ${resumeAnalysis.achievement_focus}/100

3. **Address Weaknesses:**
   ${resumeAnalysis.resume_analysis.weaknesses.map((weakness) => `- ${weakness}`).join("\n   ")}

4. **Incorporate Missing Keywords:**
   ${resumeAnalysis.keyword_analysis.missing_keywords.map((keyword) => `- ${keyword}`).join("\n   ")}

5. **Enhance Strengths:**
   ${resumeAnalysis.resume_analysis.strengths.map((strength) => `- ${strength}`).join("\n   ")}

**OPTIMIZATION TECHNIQUES TO APPLY:**

1. **Keyword Integration:**
   - Naturally incorporate missing keywords into existing bullet points, experience section, skill section (create a new skill category if necessary), and achievements section.
   - Include keywords in Skill section. Skills MUST be divided into multiple clear categories. Do NOT place all skills under one skill category — multiple skill categories should be created based on industry standards and resume best practices. Each keyword MUST be placed under the most relevant skill category. If a keyword does not belong to any existing category, create a new one.  

   2. **Achievement Enhancement:**
   - Add quantifiable metrics to existing achievements and description where possible
   - Strengthen action verbs in bullet points
   - Make accomplishments more specific and impactful
   
3. **Content Enhancement:**
   - Improve clarity and impact of existing descriptions
   - Add context where needed without removing original content
   - Strengthen weak areas identified in the analysis

4. **Weaknesses Resolution:**
   - Every weakness identified in the analysis must be explicitly resolved in the optimized resume.
   - No weakness may remain unaddressed — vague phrasing, lack of quantifiable impact, missing context, weak action verbs, or absent skills must all be corrected.
   - Each fix must transform weaknesses into clear, results-driven, and keyword-rich statements that strengthen the overall resume.
   - This step is non-optional — the optimized resume will not be considered complete until all weaknesses are fully resolved.

**OUTPUT REQUIREMENTS:**
- Return the improved resume as plain text 
- Maintain the original structure and sections
- Include ALL original content with enhancements
- Do not wrap response in markdown code blocks
- Ensure the improved resume is ready for formatting into JSON structure

**QUALITY CHECK:**
Before finalizing, verify that:
1. All original content has been preserved
2. Missing keywords have been naturally integrated
3. Weaknesses have been addressed through enhancement
4. Achievements are more quantified and impactful
5. The resume flows better and is more ATS-friendly
6. No original information has been lost or removed

Generate the optimized resume now:
`;
};
