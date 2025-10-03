import { pinecone } from "./pineconeClient.js";
import { OpenAIEmbeddings } from "@langchain/openai";

const embeddings = new OpenAIEmbeddings({
  modelName: "text-embedding-3-small",
  dimensions: 512,
});

export async function fetchRelevantChatVector(userId, query, topK = 10) {
  const queryVector = await embeddings.embedQuery(query);
  const index = pinecone.Index("chat-history");

  const result = await index.query({
    vector: queryVector,
    topK,
    includeMetadata: true,
    filter: {
      userId: userId,
    },
  });
  return result.matches.filter((match) => match.score >= 0.3 && match.metadata?.summary).map((match) => match.metadata.summary);
}
