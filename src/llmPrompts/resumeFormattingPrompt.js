export const resumeFormattingPrompt = (optimizedResumeText) => {
  return `
You are a professional resume formatter. Your task is to convert the optimized resume text into a 
structured JSON format while preserving all content and maintaining proper organization.

**OPTIMIZED RESUME TEXT TO FORMAT:**
${optimizedResumeText}

**JSON STRUCTURE TO USE:**

{
  "name": "",
  "email": "",
  "phone": "",
  "linkedin": "",
  "location": "",
  "summary": "",
  "skills": [
    {
      "category": "",
      "items": ["", "",...]
    },
     {
      "category": "",
      "items": ["", "",...]
    },
    ...
  ],
  "experience": [
    {
      "company": "",
      "position": "",
      "location": "",
      "years": "StartDate–EndDate",
      "description_points": ["", "", "",...]
    }
  ],
  "education": [
    {
      "degree": "",
      "institution": "",
      "location": "",
      "years": "StartDate–EndDate"
    }
  ],
  "certifications": [
    {
      "name": "",
      "issuer": "",
      "year": "",
      "description_points": ["", "", "",...]
    }
  ],
  "projects": [
    {
      "title": "",
      "description_points": ["", "", "",...],
      "tech_stack": ["","",...],
      "link": ""
    }
  ],
  "achievements": [
    {
      "heading": "",
      "description_points": ["", "", "",...]
    }
  ],
  "awards": [
    {
      "title": "",
      "issuer": "",
      "year": "",
      "description_points": ["", "", "",...]
    }
  ],
  "interests": ["", "",...]
}

**FORMATTING GUIDELINES:**

1. **Content Preservation:**
   - Include ALL content from the optimized resume text
   - Do not omit any sections, experiences, or achievements
   - Preserve all bullet points and descriptions exactly as they appear
   - Maintain the chronological order of experiences and education

2. **Section Handling:**
   - Only include sections that exist in the resume text
   - If a section is not present in the resume, do not include it in the JSON
   - For description_points, preserve the exact bullet points as arrays of strings

3. **Data Extraction Rules:**
   - **Contact Information**: Extract name, email, phone, LinkedIn, and location from header
   - **Summary**: Extract professional summary or objective statement
   - **Skills**: Extract Skills from the resume 
   - **Experience**: Include company, position, location, years, and all description points. All content related to each role (company's introduction text, role & responsibilities, achievements, and impacts and any other detail) MUST be included under "description_points" as bullet points. No information should be missed.
   - **Education**: Include degree, institution, location, and years
   - **Certifications**: Include name, issuer, year, and description points
   - **Projects**: Include title, description points, tech stack, and links
   - **Achievements**: Include heading and description points
   - **Awards**: Include title, issuer, year, and description points
   - **Interests**: Include as array of strings



**OUTPUT REQUIREMENTS:**
- Output ONLY the JSON object
- Do NOT wrap your response in triple backticks (\`\`\`)
- Do NOT use \`\`\`json or any markdown syntax
- Do NOT add explanations or comments outside the JSON
- Ensure the JSON is valid and properly formatted
- Double-check that no content from the resume text has been lost or omitted

**QUALITY CHECK:**
Before finalizing, verify that:
1. All contact information has been extracted correctly
2. All experience entries are included with complete details
3. All education entries are included with complete details
4. All skills mentioned in the resume are included
5. All projects, certifications, achievements, and awards are preserved
6. All bullet points and descriptions are maintained as arrays
7. No content has been lost or omitted from the original text
8. The JSON structure is valid and properly formatted
9. Dates are formatted consistently
10. All strings are properly escaped

Generate the formatted JSON now:
`;
};
