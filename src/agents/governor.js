import { invokeJson } from "../services/groq.js";

/**
 * Governor Node (Quality Control Layer)
 * Validates scripts and visual plans before rendering
 */
export const governorNode = async (state) => {
  const { script, sceneManifest } = state;

  console.log(`--- [GOVERNOR] Running Quality Control Check ---`);

  const prompt = `
Analyze this Reel production plan for viral potential.

Script:
${script.full_transcript}

Visual Plan:
${JSON.stringify(sceneManifest)}

Check for:
1. Hook Strength
2. Brevity (under 70 words)
3. Visual Sync between script and scenes

Return ONLY valid JSON:

{
  "approved": true,
  "score": 8,
  "critique": "Short explanation"
}
`;

  try {
    const evaluation = await invokeJson(prompt);

    if (evaluation.approved && evaluation.score >= 7) {
      return {
        status: "approved",
      };
    }

    console.warn(
      `!!! [GOVERNOR] Rejected: ${evaluation.critique}`
    );

    return {
      status: "rejected",
      errors: [`QC Failed: ${evaluation.critique}`],
    };
  } catch (error) {
    console.error("Governor Error:", error);

    return {
      status: "rejected",
      errors: ["QC Node crashed"],
    };
  }
};