import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerIssueTools } from "./issues.js";
import { registerPullRequestTools } from "./pulls.js";
import { registerActionTools } from "./actions.js";

export function registerGitHubTools(server: McpServer) {
  registerIssueTools(server);
  registerPullRequestTools(server);
  registerActionTools(server);
}
