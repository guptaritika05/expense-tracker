#  AI Agent Guidance (agents.md)

## Purpose

This file defines rules, constraints, and guidance for using AI tools (e.g., ChatGPT, Claude) during development of this project.

The goal is to ensure:

* Safe AI usage
* High-quality code generation
* Consistent architecture
* Prevention of invalid or insecure outputs

---

## AI Usage Philosophy

* AI is used as a **coding assistant**, not an authority
* All generated code must be **reviewed and validated manually**
* Preference is given to **simple and readable code over clever solutions**

---

##  Allowed AI Tasks

AI tools can be used for:

* Generating boilerplate code
* Refactoring code for readability
* Suggesting improvements
* Writing documentation
* Explaining concepts

---

##  Disallowed AI Behaviors

AI must NOT:

* Introduce unnecessary complexity
* Use unverified or deprecated libraries
* Generate insecure code (e.g., exposing secrets)
* Modify database schema without explicit instruction
* Break existing API contracts

---

## Architectural Constraints

AI must follow these rules:

### Backend (Flask)

* Use **Blueprints** for routing
* Keep logic separated:

  * models → database
  * schemas → validation
  * routes → API logic
* Do not mix business logic inside models

---

### Frontend (React)

* Use **functional components only**
* Use **hooks (useState, useEffect)**
* Keep components small and reusable
* Do not introduce global state libraries unnecessarily

---

## Data Safety Rules

* Never hardcode secrets (API keys, DB credentials)
* Use `.env` for configuration
* Validate all incoming data
* Prevent invalid database writes

---

## Code Quality Rules

AI-generated code must:

* Be readable and well-structured
* Follow consistent naming conventions
* Avoid deep nesting and complex logic
* Include basic validation where required

---

## Change Management

Before modifying code, AI must:

1. Understand existing structure
2. Avoid breaking existing endpoints
3. Keep backward compatibility
4. Make minimal, scoped changes

---

## API Design Rules

* Follow REST conventions
* Use meaningful route names
* Return structured JSON responses
* Use proper HTTP status codes

---

## 📊 Error Handling

* Return clear error messages
* Avoid exposing internal stack traces
* Use consistent error format

---

## 🧠 Prompting Strategy

Prompts used with AI should:

* Clearly define the task
* Specify constraints
* Request simple and clean solutions
* Avoid vague or open-ended instructions

---

## ⚠️ Limitations of AI

* AI may produce incorrect or incomplete code
* AI may not fully understand project context
* AI outputs must always be verified

---

## ✅ Verification Process

Every AI-generated output is:

1. Reviewed manually
2. Tested locally
3. Checked for edge cases
4. Validated against requirements

---

## 🚀 Future Improvements

* Introduce automated testing validation for AI outputs
* Add linting and formatting rules
* Use CI/CD to verify AI-generated code

---

## 📌 Summary

This project uses AI responsibly by:

* Constraining its behavior
* Validating all outputs
* Maintaining strict architectural discipline

---
