import { Octokit } from "octokit";

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

// List workflow runs for a repository
export async function listWorkflowRuns(
  owner: string,
  repo: string,
  options: {
    per_page?: number;
    page?: number;
    branch?: string;
    event?: string;
    status?:
      | "completed"
      | "action_required"
      | "cancelled"
      | "failure"
      | "neutral"
      | "skipped"
      | "stale"
      | "success"
      | "timed_out"
      | "in_progress"
      | "queued"
      | "requested"
      | "waiting";
  } = {}
) {
  const response = await octokit.rest.actions.listWorkflowRunsForRepo({
    owner,
    repo,
    per_page: options.per_page || 30,
    page: options.page || 1,
    branch: options.branch,
    event: options.event,
    status: options.status,
  });
  return response.data;
}

// Get a workflow run
export async function getWorkflowRun(
  owner: string,
  repo: string,
  runId: number
) {
  const response = await octokit.rest.actions.getWorkflowRun({
    owner,
    repo,
    run_id: runId,
  });
  return response.data;
}

// Get workflow run usage
export async function getWorkflowRunUsage(
  owner: string,
  repo: string,
  runId: number
) {
  const response = await octokit.rest.actions.getWorkflowRunUsage({
    owner,
    repo,
    run_id: runId,
  });
  return response.data;
}

// Cancel a workflow run
export async function cancelWorkflowRun(
  owner: string,
  repo: string,
  runId: number
) {
  const response = await octokit.rest.actions.cancelWorkflowRun({
    owner,
    repo,
    run_id: runId,
  });
  return response.data;
}

// Retry a workflow run
export async function retryWorkflowRun(
  owner: string,
  repo: string,
  runId: number
) {
  const response = await octokit.rest.actions.reRunWorkflowFailedJobs({
    owner,
    repo,
    run_id: runId,
  });
  return response.data;
}
