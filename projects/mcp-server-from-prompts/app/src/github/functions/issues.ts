import { Octokit } from "octokit";

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

// Get an issue by number
export async function getIssue(
  owner: string,
  repo: string,
  issueNumber: number
) {
  const response = await octokit.rest.issues.get({
    owner,
    repo,
    issue_number: issueNumber,
  });
  return response.data;
}

// Create a comment on an issue
export async function createIssueComment(
  owner: string,
  repo: string,
  issueNumber: number,
  body: string
) {
  const response = await octokit.rest.issues.createComment({
    owner,
    repo,
    issue_number: issueNumber,
    body,
  });
  return response.data;
}

// Update an issue
export async function updateIssue(
  owner: string,
  repo: string,
  issueNumber: number,
  updateData: {
    title?: string;
    body?: string;
    state?: "open" | "closed";
    labels?: string[];
    assignees?: string[];
  }
) {
  const response = await octokit.rest.issues.update({
    owner,
    repo,
    issue_number: issueNumber,
    ...updateData,
  });
  return response.data;
}

// List issues for a repository
export async function listIssues(
  owner: string,
  repo: string,
  options: {
    state?: "open" | "closed" | "all";
    sort?: "created" | "updated" | "comments";
    direction?: "asc" | "desc";
    per_page?: number;
    page?: number;
  } = {}
) {
  const response = await octokit.rest.issues.listForRepo({
    owner,
    repo,
    ...options,
  });
  return response.data;
}
