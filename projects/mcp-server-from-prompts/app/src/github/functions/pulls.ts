import { Octokit } from "octokit";

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

// Get a pull request by number
export async function getPullRequest(
  owner: string,
  repo: string,
  pullNumber: number
) {
  const response = await octokit.rest.pulls.get({
    owner,
    repo,
    pull_number: pullNumber,
  });
  return response.data;
}

// Create a comment on a pull request
export async function createPullRequestComment(
  owner: string,
  repo: string,
  pullNumber: number,
  body: string
) {
  const response = await octokit.rest.issues.createComment({
    owner,
    repo,
    issue_number: pullNumber,
    body,
  });
  return response.data;
}

// Update a pull request
export async function updatePullRequest(
  owner: string,
  repo: string,
  pullNumber: number,
  updateData: {
    title?: string;
    body?: string;
    state?: "open" | "closed";
    base?: string;
  }
) {
  const response = await octokit.rest.pulls.update({
    owner,
    repo,
    pull_number: pullNumber,
    ...updateData,
  });
  return response.data;
}

// List pull requests for a repository
export async function listPullRequests(
  owner: string,
  repo: string,
  options: {
    state?: "open" | "closed" | "all";
    sort?: "created" | "updated" | "popularity" | "long-running";
    direction?: "asc" | "desc";
    per_page?: number;
    page?: number;
  } = {}
) {
  const response = await octokit.rest.pulls.list({
    owner,
    repo,
    ...options,
  });
  return response.data;
}
