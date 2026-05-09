import {
  StateGraph,
  START,
  END,
} from "@langchain/langgraph";

import { ContentState } from "./state.js";

import { researcherNode } from "./agents/researcher.js";
import { writerNode } from "./agents/writer.js";
import { plannerNode } from "./agents/planner.js";
import { governorNode } from "./agents/governor.js";

/**
 * LangGraph Orchestrator
 * Defines the workflow route
 */
const builder = new StateGraph(ContentState)
  .addNode("researcher", researcherNode)
  .addNode("writer", writerNode)
  .addNode("planner", plannerNode)
  .addNode("governor", governorNode);

// Main pipeline flow
builder.addEdge(START, "researcher");
builder.addEdge("researcher", "writer");
builder.addEdge("writer", "planner");
builder.addEdge("planner", "governor");

/**
 * Conditional self-correction loop
 * If rejected → regenerate script
 */
builder.addConditionalEdges(
  "governor",
  (state) =>
    state.status === "approved"
      ? "approved"
      : "rejected",
  {
    approved: END,
    rejected: "writer",
  }
);

// Compile the graph
export const graph = builder.compile();