import { ChatOpenAI } from "@langchain/openai";
import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { configDotenv } from "dotenv";
import { calculateCOSScoreTool } from "../agenticTools/calculateCOSScoreTool.js";

configDotenv();

const llm = new ChatOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  modelName: "gpt-4o",
});

// Only include the COS calculation tool
const cosTools = [calculateCOSScoreTool];
const llmWithTools = llm.bindTools(cosTools);

async function llmCall(state) {
  // LLM decides whether to call a tool or not
  const result = await llmWithTools.invoke([...state.messages]);

  return {
    messages: [result],
  };
}

const toolNode = new ToolNode(cosTools);

function shouldContinue(state) {
  const messages = state.messages;
  const lastMessage = messages.at(-1);
  console.log("COS should continue", lastMessage?.tool_calls);
  if (lastMessage?.tool_calls?.length) {
    return "Action";
  }
  // Otherwise, we stop (reply to the user)
  return "__end__";
}

// Build workflow specifically for COS analysis
const cosAgentBuilder = new StateGraph(MessagesAnnotation)
  .addNode("llmCall", llmCall)
  .addNode("tools", toolNode)
  // Add edges to connect nodes
  .addEdge("__start__", "llmCall")
  .addConditionalEdges("llmCall", shouldContinue, {
    // Name returned by shouldContinue : Name of next node to visit
    Action: "tools",
    __end__: "__end__",
  })
  .addEdge("tools", "llmCall")
  .compile();

// Function for COS analysis with tools
export const cosAnalysisWithTools = async (systemPrompt) => {
  console.log("COS analysis with tools invocation");

  const messages = [
    {
      role: "system",
      content: systemPrompt,
    },
  ];

  const result = await cosAgentBuilder.invoke({ messages });
  return result.messages[result.messages.length - 1].content;
};
