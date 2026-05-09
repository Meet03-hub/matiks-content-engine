import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv";

dotenv.config();

// Validate API key
if (!process.env.GROQ_API_KEY) {
  throw new Error(
    "GROQ_API_KEY is missing in .env file"
  );
}

/**
 * Main Groq LLM instance
 */
export const llm = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
  temperature: 0.7,
});

/**
 * Helper function for structured JSON output
 */
export async function invokeJson(prompt) {
  const response = await llm.invoke(prompt);

  let content = response.content;

  // Handle markdown-wrapped JSON
  content = content
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(content);
}