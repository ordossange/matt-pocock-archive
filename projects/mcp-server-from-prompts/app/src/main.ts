import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerGitHubTools } from "./github/tools/index.js";
import { createExpressApp } from "./server/app.js";

// Create an MCP server
const server = new McpServer({
  name: "GitHub MCP Server",
  version: "1.0.0",
});

// Register all GitHub tools
registerGitHubTools(server);

// Create and start the Express app
const app = createExpressApp(server);

// Start the server
const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
