import fs from "fs/promises";

import { graph } from "./src/graph.js";
import { fetchVideo } from "./src/services/pexels.js";

/**
 * Main production runner
 * Simulates multi-channel orchestration
 */
async function runProductionCycle() {
  console.log(
    "🚀 Starting Matiks Content Engine Production Cycle..."
  );

  // Load all channel configs
  const channels = JSON.parse(
    await fs.readFile(
      "./src/config/channels.json",
      "utf-8"
    )
  );

  for (const channel of channels) {
    console.log(
      `\n--- PROCESSING CHANNEL: ${channel.id} ---`
    );

    try {
      /**
       * STEP 1 — Run the AI orchestration graph
       */
      const result = await graph.invoke({
        channelConfig: channel,
      });

      console.log(
        `✅ Brain phase complete for ${channel.id}. Status: ${result.status}`
      );

      /**
       * STEP 2 — Fetch stock assets
       */
      console.log(
        "--- [PRODUCTION] Fetching high-quality assets ---"
      );

      const finalManifest = [];

      for (const scene of result.sceneManifest) {
        const videoUrl = await fetchVideo(
          scene.search_query
        );

        finalManifest.push({
          ...scene,
          video_url:
            videoUrl ||
            "https://fallback-placeholder-url.mp4",
        });

        console.log(
          `   Scene ${scene.scene_id}: ${
            videoUrl
              ? "Asset Found"
              : "Fallback Used"
          }`
        );
      }

      /**
       * STEP 3 — Output production-ready JSON
       */
      const output = {
        channel: channel.id,
        script: result.script,
        manifest: finalManifest,
      };

      await fs.writeFile(
        `./data/latest_${channel.id}.json`,
        JSON.stringify(output, null, 2)
      );

      console.log(
        `🎉 Production Ready: data/latest_${channel.id}.json`
      );
    } catch (error) {
      console.error(
        `❌ Error in production for ${channel.id}:`,
        error.message
      );
    }
  }

  console.log(
    "\n✅ ALL CHANNELS PROCESSED. OPERATOR REVIEW REQUIRED."
  );
}

// Run the engine
runProductionCycle();