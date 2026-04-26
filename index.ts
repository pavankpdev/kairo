import { createDeepAgent } from "deepagents";
import { ChatOllama } from "@langchain/ollama";
import { internetSearch } from "./websearch";

// System prompt to steer the agent to be an expert researcher
const researchInstructions = `You are an expert researcher. Your job is to conduct thorough research and then write a polished report here as an MD file.

You have access to an internet search tool as your primary means of gathering information.

## \`search_web\`

Use the \`search_web\` tool whenever you need information from the internet.
Pass a single plain-English search query.
Do not invent tool names like Google search.
`;

const agent = createDeepAgent({
  model: new ChatOllama({
    model: "gemma4:e4b",
    temperature: 0,
    numCtx: 16384,
  }),
  tools: [internetSearch],
  systemPrompt: researchInstructions,
});

async function runAgent() {
    const result = await agent.invoke({
        messages: [{ role: "user", content: "What is langgraph?" }],
    });
    
    console.log(result);
}

runAgent();
