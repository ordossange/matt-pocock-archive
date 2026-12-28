import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import * as github from "../functions/index.js";

export function registerActionTools(server: McpServer) {
  // List workflow runs
  server.tool(
    "listWorkflowRuns",
    "List workflow runs for a repository",
    {
      owner: z.string(),
      repo: z.string(),
      options: z
        .object({
          per_page: z.number().optional(),
          page: z.number().optional(),
          branch: z.string().optional(),
          event: z.string().optional(),
          status: z
            .enum([
              "completed",
              "action_required",
              "cancelled",
              "failure",
              "neutral",
              "skipped",
              "stale",
              "success",
              "timed_out",
              "in_progress",
              "queued",
              "requested",
              "waiting",
            ])
            .optional(),
        })
        .optional(),
    },
    async ({ owner, repo, options }) => {
      const runs = await github.listWorkflowRuns(owner, repo, options || {});
      return {
        content: [{ type: "text", text: JSON.stringify(runs, null, 2) }],
      };
    }
  );

  // Get workflow run
  server.tool(
    "getWorkflowRun",
    "Get details of a workflow run",
    {
      owner: z.string(),
      repo: z.string(),
      runId: z.number(),
    },
    async ({ owner, repo, runId }) => {
      const run = await github.getWorkflowRun(owner, repo, runId);
      return {
        content: [{ type: "text", text: JSON.stringify(run, null, 2) }],
      };
    }
  );

  // Get workflow run usage
  server.tool(
    "getWorkflowRunUsage",
    "Get usage information for a workflow run",
    {
      owner: z.string(),
      repo: z.string(),
      runId: z.number(),
    },
    async ({ owner, repo, runId }) => {
      const usage = await github.getWorkflowRunUsage(owner, repo, runId);
      return {
        content: [{ type: "text", text: JSON.stringify(usage, null, 2) }],
      };
    }
  );

  // Cancel workflow run
  server.tool(
    "cancelWorkflowRun",
    "Cancel a workflow run",
    {
      owner: z.string(),
      repo: z.string(),
      runId: z.number(),
    },
    async ({ owner, repo, runId }) => {
      const result = await github.cancelWorkflowRun(owner, repo, runId);
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );

  // Retry workflow run
  server.tool(
    "retryWorkflowRun",
    "Retry a failed workflow run",
    {
      owner: z.string(),
      repo: z.string(),
      runId: z.number(),
    },
    async ({ owner, repo, runId }) => {
      const result = await github.retryWorkflowRun(owner, repo, runId);
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }
  );
}
