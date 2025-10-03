export const chatbotSummaryPrompt = (recentMessages) => {
  return `
You are a conversation analyzer for a Career Coaching AI assistant.

Analyze the recent messages between a user and the Assistant. Identify **independent topics** 
that are:

1. **Completed** — clearly concluded with closure or decision.
2. **Worth storing** — contain reusable value like strategies, plans, milestones, or user commitments that can guide future coaching.

---

**RECENT CONVERSATION:**  
${JSON.stringify(recentMessages, null, 2)}

---

**EVALUATION CRITERIA**

**Topic Completion**
- A topic is complete if:
  - The AI gave a suggestion/strategy **and** the user responded with agreement or commitment.
  - OR the AI asked a goal-related question, and the user made a clear decision or closure.
  - There are no open follow-ups.

**Worth Storing**
- Only include topics that involve:
  - A **plan**, **decision**, **actionable recommendation**, or **milestone**
  - Information that has **long-term or reusable value** for career coaching
- Do NOT include jokes, greetings, or vague generalities.

**Summary Guidenlines**
Summary should be concise but information-rich capturing the user's specific problem or goal 
and the AI’s actionable guidance or plan. Include important names, numbers, decisions, suggestions or 
commitments if mentioned. Must be embedding-friendly: avoid greetings, filler, or vague language.
Aim for clarity, not just brevity.


---

**FINAL OUTPUT FORMAT (Strictly this JSON):**

{
  "should_store": true | false, // true only if at least one topic qualifies
  "summaries": [
    {
      "summary": "Concise summary of the topic (problem + AI’s solution)"
    },
    ...
  ]
}

- If no topics qualify, return:
{
  "should_store": false,
  "summaries": []
}

---

**IMPORTANT:**
- Each object in "summaries" must describe ONE completed and valuable topic.
- Make summaries concise, in past tense, and easily searchable.
- Structure is used to store vector embeddings, so avoid vague or fluffy language.
`;
};
