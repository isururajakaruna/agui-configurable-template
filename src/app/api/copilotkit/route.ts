import {
  CopilotRuntime,
  ExperimentalEmptyAdapter,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { HttpAgent } from "@ag-ui/client";
import { NextRequest } from "next/server";
 
// 1. You can use any service adapter here for multi-agent support. We use
//    the empty adapter since we're only using one agent.
const serviceAdapter = new ExperimentalEmptyAdapter();
 
// 2. Create the CopilotRuntime instance and utilize the AG-UI client
//    to setup the connection with the ADK agent.
// REQUIRED: These environment variables must be set in .env.local
const agentUrl = process.env.NEXT_PUBLIC_ADK_SERVER_URL;
const agentId = process.env.NEXT_PUBLIC_ADK_AGENT_ID;

if (!agentUrl || !agentId) {
  throw new Error(
    "Missing required environment variables. Please set:\n" +
    "  - NEXT_PUBLIC_ADK_SERVER_URL (ADK agent/proxy URL)\n" +
    "  - NEXT_PUBLIC_ADK_AGENT_ID (ADK app name)\n" +
    "in your .env.local file"
  );
}

console.log("[CopilotKit] Connecting to ADK server:", agentUrl, "with agentId:", agentId);

const runtime = new CopilotRuntime({
  agents: {
    // Our FastAPI endpoint URL - uses NEXT_PUBLIC_ADK_SERVER_URL from .env.local
    // The key must match the agentId (your ADK app name)
    [agentId]: new HttpAgent({
      url: agentUrl,
      agentId: agentId
    }),
  }   
});
 
// 3. Build a Next.js API route that handles the CopilotKit runtime requests.
export const POST = async (req: NextRequest) => {
  try {
    console.log("[CopilotKit] Incoming request to /api/copilotkit");
    
    const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
      runtime, 
      serviceAdapter,
      endpoint: "/api/copilotkit",
    });
   
    const response = await handleRequest(req);
    console.log("[CopilotKit] Response status:", response.status);
    return response;
  } catch (error) {
    console.error("[CopilotKit] Error handling request:", error);
    throw error;
  }
};