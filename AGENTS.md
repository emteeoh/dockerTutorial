# AGENTS.md

Extends `~/projects/base/AGENTS.md`. That document is authoritative for all universal
conventions. Sections here either add project-specific detail or override base behaviour.
Where this file conflicts with base, this file wins.

---

## 1. Project Context

<!-- One paragraph describing what this project is and who it is for. -->

---

## 2. Stack

<!-- List the primary technologies: language/runtime, framework, database, etc. -->

- **Language:**
- **Framework:**
- **Communication:**
- **Infrastructure:**

---

## 3. Architecture

<!--
Key architectural decisions an agent needs to know before writing code.
Cover things that are non-obvious or that contradict common patterns.
Reference ADRs in docs/ where they exist.
-->

---

## 4. Commands

<!--
The commands an agent needs to run the project, test it, lint it, and build it.
-->

- **Install:**
- **Run:**
- **Test:**
- **Lint:**
- **Build:**

---

## 5. CI/CD Tooling

<!--
The concrete tools that implement the pipeline phases required by base §7.
Examples: GitHub Actions / GitLab CI / Jenkins / Forgejo Actions
Registry, scanner names, runner platform.
-->

- **Platform:**
- **Registry:**
- **Static analysis:**
- **Dependency scanning:**
- **Security linting:**

---

## 6. Overrides

<!--
Any explicit overrides to base conventions. Each override MUST include a
brief rationale. If there are no overrides, remove this section.
-->
