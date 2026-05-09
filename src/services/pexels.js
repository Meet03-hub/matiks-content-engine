import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const PEXELS_API_KEY = process.env.PEXELS_API_KEY;

/**
 * Fetch vertical stock footage
 */
export const fetchVideo = async (query) => {
  try {
    const response = await axios.get(
      "https://api.pexels.com/videos/search",
      {
        params: {
          query,
          orientation: "portrait",
          per_page: 1,
          size: "medium",
        },
        headers: {
          Authorization: PEXELS_API_KEY,
        },
      }
    );

    if (response.data.videos.length > 0) {
      const videoFiles =
        response.data.videos[0].video_files;

      const bestFile =
        videoFiles.find((f) => f.quality === "hd") ||
        videoFiles[0];

      return bestFile.link;
    }

    return null;
  } catch (error) {
    console.error(
      `Pexels API Error for "${query}":`,
      error.message
    );

    return null;
  }
};