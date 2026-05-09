import { invokeJson } from "../services/groq.js";

/**
 * Researcher Node
 * Finds a viral topic angle for a niche
 */
export const researcherNode = async (state) => {
  const { niche, persona } = state.channelConfig;

  console.log(`--- [RESEARCHER] Finding viral angle for: ${niche} ---`);

  const prompt = `
You are a viral content strategist for a 10M+ follower Instagram page.

Niche: ${niche}
Persona: ${persona}

Task:
Generate a high-retention topic for a 30-60 second reel.

The topic must contain:
- a curiosity gap
- emotional tension
- or a high-stakes insight

Return ONLY valid JSON in this format:

{
  "angle": "The core controversial or helpful idea",
  "hook_concept": "Why this stops the scroll",
  "reasoning": "Why this fits the niche"
}
`;

  try {
    const data = await invokeJson(prompt);

    return {
      topic: data.angle,
      status: "topic_identified",
    };
  } catch (error) {
    console.error("Researcher Error:", error);

    return {
      errors: ["Failed to generate viral topic"],
      status: "research_failed",
    };
  }
};