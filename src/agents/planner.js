import { invokeJson } from "../services/groq.js";

/**
 * Planner Node (Visual Director)
 * Maps script sections to visual intents
 */
export const plannerNode = async (state) => {
  const { script, channelConfig } = state;

  console.log(`--- [PLANNER] Creating Visual Scene Manifest ---`);

  const prompt = `
You are a Visual Director for short-form vertical videos.

Script:
${script.full_transcript}

Channel Visual Theme:
${channelConfig.visual_style}

Task:
Break the script into 4 visual scenes.

For each scene provide:
1. search_query
2. emotional_intent
3. overlay_text

Return ONLY valid JSON:

{
  "manifest": [
    {
      "scene_id": 1,
      "search_query": "...",
      "emotional_intent": "...",
      "overlay_text": "..."
    }
  ]
}
`;

  try {
    const data = await invokeJson(prompt);

    return {
      sceneManifest: data.manifest,
      status: "manifest_ready",
    };
  } catch (error) {
    console.error("Planner Error:", error);

    return {
      errors: ["Failed to create visual manifest"],
      status: "planner_failed",
    };
  }
};