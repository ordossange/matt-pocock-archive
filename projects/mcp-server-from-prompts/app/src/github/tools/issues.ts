import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import * as github from "../functions/index.js";

export function registerIssueTools(server: McpServer) {
  // Get an issue by number
  server.tool(
    "getIssue",
    "Get an issue by number",
    { owner: z.string(), repo: z.string(), issueNumber: z.number() },
    async ({ owner, repo, issueNumber }) => {
      const issue = await github.getIssue(owner, repo, issueNumber);
      return {
        content: [{ type: "text", text: JSON.stringify(issue, null, 2) }],
      };
    }
  );

  // Create a comment on an issue
  server.tool(
    "createIssueComment",
    "Create a comment on an issue",
    {
      owner: z.string(),
      repo: z.string(),
      issueNumber: z.number(),
      body: z.string(),
    },
    async ({ owner, repo, issueNumber, body }) => {
      const comment = await github.createIssueComment(
        owner,
        repo,
        issueNumber,
        body
      );
      return {
        content: [{ type: "text", text: JSON.stringify(comment, null, 2) }],
      };
    }
  );

  // Update an issue
  server.tool(
    "updateIssue",
    "Update an issue",
    {
      owner: z.string(),
      repo: z.string(),
      issueNumber: z.number(),
      updateData: z.object({
        title: z.string().optional(),
        body: z.string().optional(),
        state: z.enum(["open", "closed"]).optional(),
        labels: z.array(z.string()).optional(),
        assignees: z.array(z.string()).optional(),
      }),
    },
    async ({ owner, repo, issueNumber, updateData }) => {
      const issue = await github.updateIssue(
        owner,
        repo,
        issueNumber,
        updateData
      );
      return {
        content: [{ type: "text", text: JSON.stringify(issue, null, 2) }],
      };
    }
  );

  // List issues for a repository
  server.tool(
    "listIssues",
    "List issues for a repository",
    {
      owner: z.string(),
      repo: z.string(),
      options: z
        .object({
          state: z.enum(["open", "closed", "all"]).optional(),
          sort: z.enum(["created", "updated", "comments"]).optional(),
          direction: z.enum(["asc", "desc"]).optional(),
          per_page: z.number().optional(),
          page: z.number().optional(),
        })
        .optional(),
    },
    async ({ owner, repo, options }) => {
      const issues = await github.listIssues(owner, repo, options || {});
      return {
        content: [{ type: "text", text: JSON.stringify(issues, null, 2) }],
      };
    }
  );
}
