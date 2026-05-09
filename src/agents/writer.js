import { invokeJson } from "../services/groq.js";
import fs from "fs/promises";

/**
 * Writer Node
 * Converts a viral topic into a retention-optimized script
 */
export const writerNode = async (state) => {
  const { topic, channelConfig } = state;

  // Load proven hooks from Pattern Memory
  const memoryData = await fs.readFile(
    "./data/pattern-memory.json",
    "utf-8"
  );

  const memory = JSON.parse(memoryData);

  const randomHook =
    memory.proven_hooks[
      Math.floor(Math.random() * memory.proven_hooks.length)
    ];

  console.log(`--- [WRITER] Drafting script for: ${topic} ---`);

  const prompt = `
You are a professional short-form video scriptwriter.

Topic:
${topic}

Style:
${channelConfig.persona}

Hook Template:
${randomHook}

Guidelines:
1. Hook (0-3s): Must stop the scroll immediately.
2. Body (3-25s): High-value and concise.
3. CTA (25-30s): Low-friction and engaging.

Return ONLY valid JSON:

{
  "hook": "The first sentence",
  "body": "Main content under 60 words",
  "cta": "Closing CTA",
  "full_transcript": "Complete voiceover script"
}
`;

  try {
    const scriptData = await invokeJson(prompt);
    return {
      script: scriptData,
      status: "script_written",
    };
  } catch (error) {
    console.error("Writer Error:", error);

    return {
      errors: ["Failed to draft script"],
      status: "writer_failed",
    };
  }
};