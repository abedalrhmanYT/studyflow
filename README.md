
# StudyFlow — Student Task Manager

![CI/CD Status](https://github.com/abedalrhmanYT/studyflow/actions/workflows/ci-cd.yml/badge.svg?branch=main)
![Version](https://img.shields.io/badge/Version-1.1-blue)
![Tests](https://img.shields.io/badge/Unit%20Tests-14-green)
![Deployment](https://img.shields.io/badge/Deployment-GitHub%20Pages-blue)

## Project Overview

StudyFlow is a web-based student task management application designed to help students organize assignments, manage deadlines, track academic progress, and prioritize their tasks.

This project demonstrates the practical implementation of DevOps principles using an automated Continuous Integration and Continuous Deployment (CI/CD) pipeline.

## Live Application

https://abedalrhmanYT.github.io/studyflow/

## GitHub Repository

https://github.com/abedalrhmanYT/studyflow

## Features

- Add, edit, and delete tasks.
- Organize tasks by subject.
- Set deadlines and priorities.
- Track task completion.
- Detect overdue tasks.
- Calculate completion progress.
- Search, filter, and sort tasks.
- Switch between light and dark modes.
- Store tasks locally using browser LocalStorage.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | User interface |
| JavaScript | Application logic |
| CSS | Styling |
| Vite | Development and production build |
| Vitest | Automated unit testing |
| ESLint | Code quality validation |
| Node.js 24 | CI/CD runtime |
| Git | Version control |
| GitHub | Source code collaboration |
| GitHub Actions | CI/CD automation |
| GitHub Pages | Production hosting |
| LocalStorage | Browser-based data persistence |

## Local Development

### Prerequisites

- Node.js 24 or a compatible newer version
- npm
- Git

### Installation

```bash
git clone https://github.com/abedalrhmanYT/studyflow.git
cd studyflow
npm ci
npm run dev
```

### Run Unit Tests

```bash
npm test
```

### Check Code Quality

```bash
npm run lint
```

### Create Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

On Windows PowerShell, use npm.cmd instead of npm if script execution is disabled.

## CI/CD Pipeline

The workflow is located at:

`.github/workflows/ci-cd.yml`

The pipeline consists of three separate sequential jobs.

```mermaid
flowchart LR
    A[Push or Pull Request] --> B[Test]
    B -->|Success| C[Build]
    B -->|Failure| F[Pipeline Stops]
    C -->|Success| D[Upload Build Artifact]
    D --> E{Main Branch?}
    E -->|Yes| G[Download Artifact]
    G --> H[Deploy to GitHub Pages]
    E -->|No| I[Skip Deployment]
    C -->|Failure| F
```

### Job 1 — Test

The Test job performs automated validation before building the application.

Steps:

1. Checkout the repository.
2. Set up Node.js 24.
3. Install dependencies using npm ci.
4. Validate code quality using ESLint.
5. Execute unit tests using Vitest.

If a test fails, the Build job does not execute.

### Job 2 — Build

The Build job depends on the successful completion of the Test job.

Steps:

1. Checkout the repository.
2. Set up Node.js.
3. Install project dependencies.
4. Generate the production build using Vite.
5. Upload the dist directory as a build artifact.

Artifact name: `studyflow-build`

Artifact retention: 7 days.

### Job 3 — Deploy

The Deploy job depends on the successful completion of the Build job.

Steps:

1. Download the build artifact.
2. Configure GitHub Pages.
3. Package the production files as a Pages artifact.
4. Deploy the application to GitHub Pages.

Deployment is restricted to the main branch and is skipped during pull requests.

## Workflow Triggers

| Event | Test | Build | Deploy |
|---|---|---|---|
| Push to main | Yes | Yes | Yes |
| Pull request targeting main | Yes | Yes | No |
| Manual execution on main | Yes | Yes | Yes |
| Manual execution on another branch | Yes | Yes | No |

Build and Deploy execute only when their required preceding jobs succeed.

## Artifact Transfer

GitHub Actions jobs execute in separate runner environments.

Artifacts are used to transfer the production build between the Build and Deploy jobs without rebuilding the application.

```mermaid
flowchart LR
    A[Vite Build] --> B[dist directory]
    B --> C[studyflow-build artifact]
    C --> D[Download artifact]
    D --> E[github-pages artifact]
    E --> F[Live Website]
```

| Artifact | Purpose |
|---|---|
| studyflow-build | Transfers production files between jobs |
| github-pages | Packages files for GitHub Pages deployment |

## Automated Testing

The project contains 14 automated unit tests.

Test file:

`src/utils/tasks.test.js`

| ID | Test Case |
|---|---|
| 01 | Add a task |
| 02 | Reject empty task titles |
| 03 | Edit a task |
| 04 | Reject empty edited titles |
| 05 | Delete a task |
| 06 | Complete a task |
| 07 | Handle empty progress |
| 08 | Calculate partial progress |
| 09 | Detect overdue tasks |
| 10 | Exclude completed tasks from overdue tasks |
| 11 | Search tasks by subject |
| 12 | Filter tasks by status |
| 13 | Persist tasks in storage |
| 14 | Handle corrupted storage data |

Verified result: 14 passed, 0 failed.

## Failure Handling

An intentionally failing unit test was introduced in a separate demonstration branch:

`demo/failed-test`

The demonstration verified that:

- The Test job failed.
- The Build job was skipped.
- The Deploy job was skipped.
- The demonstration branch was not deployed.
- Branch protection prevented merging the failing code.
- The production version remained unaffected.

The demonstration pull request was closed without merging.

Evidence:

https://github.com/abedalrhmanYT/studyflow/pull/2

## Branch Protection

The main branch is protected using an active GitHub Ruleset named `Protect main branch`.

Protection requirements include:

- Pull requests before merging.
- Successful Test status check.
- Successful Build status check.
- Branches must be up to date before merging.
- Force pushes are blocked.
- Branch deletion is restricted.

The protection was validated using the intentionally failing pull request.

## Continuous Deployment Demonstration

The application was initially deployed as Version 1.0.

The version was subsequently updated to Version 1.1 and pushed to the main branch.

GitHub Actions automatically executed the Test, Build, and Deploy jobs and published the updated website without manual deployment.

This demonstrates a complete Continuous Deployment process.

## Verified Pipeline Results

The successful workflow run #9 produced the following results:

| Metric | Result |
|---|---|
| Pipeline status | Success |
| Unit tests | 14/14 passed |
| Successful jobs | 3/3 |
| Build artifacts | 2 |
| Total duration | 46 seconds |
| Errors | 0 |
| Reported warnings | 0 |

Workflow history:

https://github.com/abedalrhmanYT/studyflow/actions

## Team Members

### Member 1 — abedalrhmanYT

Responsibilities:

- Application development.
- User interface implementation.
- Task management logic.
- Automated unit tests.
- Initial CI workflow and Test job.
- Branch protection configuration.
- Pipeline validation and maintenance.

### Member 2 — Ahmed Assem (ahmed20assem)

Responsibilities:

- Build job implementation.
- Artifact upload and download.
- Deploy job implementation.
- GitHub Pages integration.
- Production build configuration.
- Pull request collaboration.

## DevOps Concepts Demonstrated

- Version control.
- Collaborative development.
- Feature branches.
- Pull requests.
- Continuous Integration.
- Continuous Deployment.
- Automated testing.
- Code quality validation.
- Workflow triggers.
- Job dependencies.
- Artifact management.
- Deployment environments.
- Branch protection.
- Failure handling.
- Automated production deployment.

## Project Status

The application and CI/CD pipeline are operational.

StudyFlow is an educational project demonstrating automated software delivery using GitHub Actions.
