# Part Assignment 6 – Answer Sheet (Q2–Q17)

**Course:** Playwright Automation & AI Engineering – Module 5
**Student:** Udayakumar C

---

## Task 2: Version Control & Git

**Q2. What is the purpose of a Version Control System (VCS)?**
A VCS records every change made to files over time. It lets a team see who changed what and when, go back to any earlier version, work on separate branches in parallel, and merge their work safely without overwriting each other's changes.

**Q3. Which Git command saves staged changes into the local repository?**
`git commit -m "message"` — it saves the staged changes (added with `git add`) as a new commit in the local repository.

## Task 3: GitHub & Collaboration

**Q4. What is the purpose of a remote repository in GitHub?**
A remote repository is a shared copy of the project hosted on GitHub. It acts as a central place where team members push and pull code, keeps a backup of the history, and is used for collaboration features such as pull requests, code review and CI/CD (GitHub Actions).

**Q5. Which Git command uploads local commits to a remote repository?**
`git push` — for example `git push origin main`.

## Task 4: Jenkins & CI/CD

**Q6. What is Jenkins used for in automation testing?**
Jenkins is an open-source CI/CD server. In automation testing it automatically pulls the latest code, installs dependencies, runs the test suite (e.g. Playwright tests) on every change or on a schedule, publishes reports, and notifies the team when a build or test fails.

**Q7. What is the purpose of a webhook in a CI/CD pipeline?**
A webhook is an automatic HTTP notification sent by the code host (e.g. GitHub) to the CI server (e.g. Jenkins) when an event happens, such as a push or pull request. It triggers the pipeline immediately, so tests run on every change without manual start or constant polling.

## Task 5: GitHub Actions

**Q8. Differentiate between Git and GitHub.**

| Git | GitHub |
|---|---|
| A version control **tool** installed on your computer | A cloud **platform/website** that hosts Git repositories |
| Tracks changes, commits, branches locally | Adds collaboration: remote repos, pull requests, issues, code review |
| Works offline, command-line based | Online, web-based; also provides GitHub Actions for CI/CD |

Note: GitHub Actions workflow files are stored in the `.github/workflows/` folder of the repository.

**Q9. Explain the purpose of `git push` and `git pull`.**
- `git push` – uploads (sends) your local commits to the remote repository so others can see them.
- `git pull` – downloads the latest commits from the remote repository and merges them into your local branch, keeping your copy up to date.

Note: in GitHub Actions, a `git push` to the repository triggers the workflow file (`.github/workflows/*.yml`), which defines the jobs and steps (install, test, report) to run automatically.

## Task 6: API Testing Basics

**Q10. What is a GET request?**
A GET request is an HTTP method used to **retrieve/read** data from a server without changing it. Example: `GET /booking/{id}` returns the booking details. A successful GET usually returns status **200 OK**.

**Q11. What is a POST request?**
A POST request is an HTTP method used to **send data to the server to create a new resource**. The data is sent in the request body (usually JSON). Example: `POST /booking` creates a new booking. The standard success code for a created resource is **201 Created** (meaning the resource was successfully created); some APIs such as restful-booker return **200 OK** instead.

## Task 7: API Authentication & Network Interception

**Q12. What is the purpose of a Bearer Token in API authentication?**
A Bearer Token is an access token sent in the request header (`Authorization: Bearer <token>`) to prove the client is authenticated. Whoever "bears" a valid token is allowed to access protected endpoints, so the username and password do not need to be sent with every request.

**Q13. What is the purpose of `page.route()` in Playwright?**
`page.route()` intercepts network requests made by the page that match a URL pattern. It lets the test **mock** responses (`route.fulfill()`), **modify** real responses (`route.fetch()` + `route.fulfill()`), **block** requests (`route.abort()`) or let them continue (`route.continue()`). This makes UI tests faster, stable and independent of the real backend.

## Task 8: AI & Prompt Engineering

**Q14. What is Prompt Engineering?**
Prompt Engineering is the practice of writing clear, specific instructions (prompts) for an AI model — giving role, context, requirements, constraints and expected output format — so that the AI produces accurate and useful results, such as correct test cases or test code.

**Q15. Why should AI-generated test code be reviewed before using it in automation?**
AI can produce code that looks correct but has wrong locators, outdated APIs, missing or weak assertions, hardcoded data or secrets, or logic that does not match the real application. Human review ensures the code is correct, secure, maintainable and actually tests the business requirement, avoiding false passes and flaky tests.

## Task 9: AI-Assisted Automation

**Q16. What is the purpose of GitHub Copilot in software development or test automation?**
GitHub Copilot is an AI coding assistant inside the editor (e.g. VS Code). It suggests code, completes functions, generates test cases and Playwright scripts, explains code and helps debug, which speeds up development. The tester still reviews and validates every suggestion.

**Q17. What is MCP (Model Context Protocol), and how does it help AI tools interact with external tools or systems?**
MCP is an open standard that defines how AI applications connect to external tools and data sources through "MCP servers". Instead of custom integrations for each tool, the AI uses one common protocol to call tools (e.g. a browser, GitHub, a database or Playwright). For example, with the Playwright MCP server an AI assistant can open a browser, navigate pages, click elements and read page content, helping it explore an app and generate or debug tests.
