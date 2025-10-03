import { v4 as uuidv4 } from "uuid";
import { pinecone } from "./pineconeClient.js";
import { OpenAIEmbeddings } from "@langchain/openai";

const embeddings = new OpenAIEmbeddings({
  modelName: "text-embedding-3-small",
  dimensions: 512,
});

export function storeChatMessageVector(userId, summaries = []) {
  if (!Array.isArray(summaries) || summaries.length === 0) return;
  const index = pinecone.Index("chat-history");

  const embeddings = new OpenAIEmbeddings({
    modelName: "text-embedding-3-small",
    dimensions: 512,
  });

  Promise.all(
    summaries.map(async (summary) => {
      if (!summary?.summary?.trim()) return;

      const vector = await embeddings.embedQuery(summary?.summary);
      await index.upsert([
        {
          id: uuidv4(),
          values: vector,
          metadata: {
            userId,
            summary: summary?.summary,
            timestamp: Date.now(),
          },
        },
      ]);
    })
  ).catch((err) => {
    console.error("Error storing summaries in Pinecone:", err);
  });
}
