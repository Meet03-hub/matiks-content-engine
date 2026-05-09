import { Annotation } from "@langchain/langgraph";

/**
 * Central state object
 * Represents the content assembly pipeline
 */
export const ContentState = Annotation.Root({
  
  // Instagram channel configuration
  channelConfig: Annotation({
    reducer: (_, newValue) => newValue,
  }),

  // Topic identified by the researcher
  topic: Annotation({
    reducer: (_, newValue) => newValue,
  }),

  // Final generated script
  script: Annotation({
    reducer: (_, newValue) => newValue,
  }),

  // Scene Manifest (core innovation)
  sceneManifest: Annotation({
    reducer: (_, newValue) => newValue,
  }),

  // Pipeline execution status
  status: Annotation({
    reducer: (_, newValue) => newValue,
    default: () => "pending",
  }),

  // Quality control & system errors
  errors: Annotation({
    reducer: (oldValue, newValue) => [
      ...(oldValue || []),
      ...newValue,
    ],
    default: () => [],
  }),
});