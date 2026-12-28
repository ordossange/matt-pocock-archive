import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import * as github from "../functions/index.js";

export function registerPullRequestTools(server: McpServer) {
  // Get a pull request by number
  server.tool(
    "getPullRequest",
    "Get a pull request by number",
    { owner: z.string(), repo: z.string(), pullNumber: z.number() },
    async ({ owner, repo, pullNumber }) => {
      const pullRequest = await github.getPullRequest(owner, repo, pullNumber);
      return {
        content: [{ type: "text", text: JSON.stringify(pullRequest, null, 2) }],
      };
    }
  );

  // Create a comment on a pull request
  server.tool(
    "createPullRequestComment",
    "Create a comment on a pull request",
    {
      owner: z.string(),
      repo: z.string(),
      pullNumber: z.number(),
      body: z.string(),
    },
    async ({ owner, repo, pullNumber, body }) => {
      const comment = await github.createPullRequestComment(
        owner,
        repo,
        pullNumber,
        body
      );
      return {
        content: [{ type: "text", text: JSON.stringify(comment, null, 2) }],
      };
    }
  );

  // Update a pull request
  server.tool(
    "updatePullRequest",
    "Update a pull request",
    {
      owner: z.string(),
      repo: z.string(),
      pullNumber: z.number(),
      updateData: z.object({
        title: z.string().optional(),
        body: z.string().optional(),
        state: z.enum(["open", "closed"]).optional(),
        base: z.string().optional(),
      }),
    },
    async ({ owner, repo, pullNumber, updateData }) => {
      const pullRequest = await github.updatePullRequest(
        owner,
        repo,
        pullNumber,
        updateData
      );
      return {
        content: [{ type: "text", text: JSON.stringify(pullRequest, null, 2) }],
      };
    }
  );

  // List pull requests for a repository
  server.tool(
    "listPullRequests",
    "List pull requests for a repository",
    {
      owner: z.string(),
      repo: z.string(),
      options: z
        .object({
          state: z.enum(["open", "closed", "all"]).optional(),
          sort: z
            .enum(["created", "updated", "popularity", "long-running"])
            .optional(),
          direction: z.enum(["asc", "desc"]).optional(),
          per_page: z.number().optional(),
          page: z.number().optional(),
        })
        .optional(),
    },
    async ({ owner, repo, options }) => {
      const pullRequests = await github.listPullRequests(
        owner,
        repo,
        options || {}
      );
      return {
        content: [
          { type: "text", text: JSON.stringify(pullRequests, null, 2) },
        ],
      };
    }
  );
}
