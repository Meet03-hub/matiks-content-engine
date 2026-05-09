/**
 * Shotstack Video Assembly Mock
 * Demonstrates "Video-as-Code" architecture
 */
export const assemblyVideoJSON = (
  manifest,
  script
) => {
  return {
    timeline: {
      soundtrack: {
        src: "https://stock-music-url.mp3",
        effect: "fadeOut",
      },

      tracks: [
        {
          clips: manifest.map((scene) => ({
            asset: {
              type: "video",
              src: scene.video_url,
            },
            start: 0,
            length: 5,
          })),
        },

        {
          clips: [
            {
              asset: {
                type: "html",
                html: `<p>${script.hook}</p>`,
              },
              start: 0,
              length: 3,
            },
          ],
        },
      ],
    },

    output: {
      format: "mp4",
      resolution: "hd",
    },
  };
};