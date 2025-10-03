import { ChatOpenAI } from "@langchain/openai";
import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { configDotenv } from "dotenv";
import { getResumeAnalysisTool } from "../agenticTools/getResumeTool.js";
import { getCareerGoalsTool } from "../agenticTools/getCareerGoalsTool.js";
import { getCareerRoadmapTool } from "../agenticTools/getCareerRoadmapTool.js";
import { getSalaryAnalysisTool } from "../agenticTools/getSalaryAnalysisTool.js";
import { getCVTool } from "../agenticTools/getCVTool.js";
import { getUserInsights } from "../agenticTools/getUserInsightsTool.js";
import { getUserDataTool } from "../agenticTools/getUserDataTool.js";
import { getCOSTool } from "../agenticTools/getCOSTool.js";
configDotenv();

const llm = new ChatOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  modelName: "gpt-4o",
});

const tools = [getResumeAnalysisTool, getCareerGoalsTool, getCareerRoadmapTool, getSalaryAnalysisTool, getCVTool, getUserInsights, getUserDataTool, getCOSTool];
const llmWithTools = llm.bindTools(tools);

async function llmCall(state) {
  // LLM decides whether to call a tool or not
  const result = await llmWithTools.invoke([...state.messages]);

  return {
    messages: [result],
  };
}

const toolNode = new ToolNode(tools);

function shouldContinue(state) {
  const messages = state.messages;
  const lastMessage = messages.at(-1);
  console.log("should continue", lastMessage?.tool_calls);
  if (lastMessage?.tool_calls?.length) {
    return "Action";
  }
  // Otherwise, we stop (reply to the user)
  return "__end__";
}

// Build workflow
const agentBuilder = new StateGraph(MessagesAnnotation)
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

export const chatbotPromptHandler = async (messages) => {
  console.log("invoking on", messages);
  const result = await agentBuilder.invoke({ messages });
  return result.messages[result.messages.length - 1].content;
};

// Streaming version that emits chunks via callback
export const chatbotPromptHandlerStream = async (messages, onChunk) => {
  console.log("streaming invocation on", messages);

  try {
    // For streaming, we need to handle the LLM response differently
    const streamingLLM = new ChatOpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      modelName: "gpt-4o",
      streaming: true,
      callbacks: [
        {
          handleLLMNewToken(token) {
            if (token) {
              onChunk(token);
            }
          },
        },
      ],
    });

    const streamingLLMWithTools = streamingLLM.bindTools(tools);

    // Create a streaming-compatible agent
    async function streamingLLMCall(state) {
      const result = await streamingLLMWithTools.invoke([...state.messages]);
      return {
        messages: [result],
      };
    }

    const streamingAgentBuilder = new StateGraph(MessagesAnnotation)
      .addNode("llmCall", streamingLLMCall)
      .addNode("tools", toolNode)
      .addEdge("__start__", "llmCall")
      .addConditionalEdges("llmCall", shouldContinue, {
        Action: "tools",
        __end__: "__end__",
      })
      .addEdge("tools", "llmCall")
      .compile();

    const result = await streamingAgentBuilder.invoke({ messages });
    return result.messages[result.messages.length - 1].content;
  } catch (error) {
    console.error("Streaming error:", error);
    onChunk("Sorry, something went wrong with the assistant.");
    return "Sorry, something went wrong with the assistant.";
  }
};
