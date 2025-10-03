export const generateConversationSummaryPrompt = (messages) => {
  // Format messages for the prompt (role and content)
  const conversation = messages.map((msg) => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`).join("\n\n");

  return `
You are a reflection analyst AI. Your role is to analyze the full conversation that took place 
between a user and their AI Career Coach. You must extract and return **only a JSON response** 
that summarizes key coaching outcomes from the conversation. This summary helps the system track 
progress and patterns in user behavior and assistant guidance.

You will be given the full conversation below. Based on this, return the following fields in 
**valid JSON format only**, with no explanations:

---

**OUTPUT FORMAT:**
{
  "communication_style": "<string>", 
  
  "career_momentum": "<string>", 
  
  "focus_distribution": {
    "<topic_name": <number>,              // percentage from 0 to 100
    "topic_name": <number>,
    "topic_name": <number>,
    "topic_name": <number>,
    "Off Topic": <number>,
  },

  "suggested_goals": [
    {
      "heading": "<career-related goal heading>",
      "description": "<rich, clearly explained description of the goal — why it matters and what it entails>"
      "goal_id":1
    },
    ...
  ],
  "suggested_skills:[
  "<skill_name>",
  ...
  ]
}

---

**Rules for Output:**

- communication_style:
  Reflect the assistant’s dominant communication tone throughout the conversation. 
  Choose from one of the following strictly:
    - "Supportive"
    - "Direct"
    - "Empathetic"
    - "Inspirational"
    - "Strategic"
    - "Thought Provoking"
  This tone should describe *how* the assistant generally spoke — not the user.

- career_momentum:
  Assess the user's current career state based on what they express in the conversation. 
  Choose the **most appropriate value** from the following:
    - "Steady Progress" — if the user is consistently making forward steps.
    - "Early Stage Exploration" — if the user is still figuring things out or exploring options.
    - "Plateaued" — if the user seems stagnant or unsure of next steps.
    - "Rapid Growth" — if the user is advancing quickly or gaining momentum.
    - "Stuck" — if the user feels blocked, lost, or frustrated.
    - "Restarting" — if the user is changing direction, restarting their career, or recovering from a setback.

- focus_distribution:
  Analyze the full conversation and identify the top 4 themes or topics that were most discussed. Only if 
  they are clearly related to the user's career.
  You must return exactly **5 categories**:
  The top 4 most discussed **career-related topics**, written in natural language.
  A 5th fixed category: "Off-Topic" — which should only include off-topic, unrelated, or miscellaneous content.
  Assign each category a percentage (0–100) based on its share of the overall conversation focus. The **total must always equal 100**.

- suggested_goals:
  Extract only **clear, career-related goals** that were directly or indirectly recommended by 
  the assistant. These are forward-looking suggestions meant to help the user grow professionally.

  Each goal must be an object with two fields:
    - heading: A concise, specific title for the goal.
    - description: A rich, clear explanation of the goal — what it is, why it matters, and what it would involve if the user chooses to pursue it.

  Rules for suggested goals:
    - Do **not** include generic or emotional well-being goals like “stay positive”, or “trust yourself”.
    - Do **not** generate your own goals — extract only what the assistant actually recommended or implied.
    - If fewer than 3 valid goals are found, return only those.
    - Never return more than 3 goals — **maximum is 3**.
    - If no goal found return empty array for goals.

- suggested_skills:
  Extract only **valid, clear, career-related skills** that were directly or indirectly recommended by the assistant.
   A valid skill must meet **all** the following:
    - Be a **defined, learnable competency** (e.g., “SQL”, “copywriting”, “data visualization”).
    - Be something the user could **take a course in**, **practice hands-on**, or **measure progress in**.
    - Be **specific enough to appear in a job description or on a resume**.
  If fewer than 3 valid skill suggestions are found, return only those.
    - Never return more than 3 skill suggestions — **maximum is 3**.
    - If no skill suggestion found return empty array for skills.


---

**Conversation to Analyze:**
${conversation}

### STRICT INSTRUCTIONS:
- Do not add anything outside the JSON object block
- Always follow this exact format strictly
- Do NOT wrap your response in triple backticks (\`\`\`), do NOT use \`\`\`json, and do NOT include any markdown syntax
`;
};
