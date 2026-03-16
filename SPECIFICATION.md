# Task 2: Building from Scratch with Spec-Driven Development

## Scenario

You are continuing in your role as a Graduate Developer at Datacom. Your manager has entrusted you with building a "Kudos" system for the internal employee portal. The initial request is simple: "We need a way for people to give kudos to each other." Your job is to take on the role of an AI Architect, using a spec-driven development process to transform this ambiguous idea into a robust feature.

## Learning Objectives

- The fundamental difference between interactive "vibe coding" and structured, planning-first methodology
- The practical workflow for translating high-level feature requests into formal specifications
- The critical role of the developer in reviewing, refining, and augmenting AI-generated requirements
- How to manage and execute development plans based on pre-defined task lists

## Deliverables

1. **A link to a new, public Git repository** containing the full project source code
2. **`SPECIFICATION.md`** - The final, refined requirements and technical design used to generate the code

## Step-by-Step Instructions

### Step 1: Initiate the Specification

1. In your chosen AI development environment, initiate the process for generating a new feature from a high-level description
2. Enter the initial prompt:
   ```
   Create a feature for our internal web app that allows users to give 'kudos' to their colleagues. A user should be able to select another user from a list, write a short message of appreciation, and submit it. There should also be a public feed on the main dashboard where all recently submitted kudos are visible.
   ```

### Step 2: Review and Refine the Specification

The AI will process your request and generate a formal specification, likely including functional requirements and a technical design.

#### Your Task (Requirements): Add Content Moderation

The initial request did not consider content moderation. As the architect, you must add this:

- Edit the generated requirements to add a new user story for an administrator to be able to hide or delete inappropriate kudos messages
- Consider edge cases like spam, inappropriate content, or duplicate submissions

#### Your Task (Design): Update Database Schema

Review the proposed database schema. To support the moderation feature, the design needs to be updated:

- Edit the design document to add a new field to the Kudos table, such as `is_visible` (boolean, default: true)
- Consider additional fields that might be needed for moderation (e.g., `moderated_by`, `moderated_at`, `reason_for_moderation`)

### Step 3: Approve the Specification and Execute Implementation

1. Once you have refined the specification to be complete and correct, formally approve it within your development environment
2. This approval will trigger the AI agent to begin the implementation phase, following the plan it generated based on your approved spec
3. Observe as it creates files and writes the code

### Step 4: Commit and Push to Repository

1. Once the AI has completed the implementation, your feature is complete
2. Save the final requirements and design you approved into a single `SPECIFICATION.md` file
3. Initialize a new Git repository, add all the generated files (including your `SPECIFICATION.md`), and create an initial commit
4. Create a new public repository on a platform like GitHub or GitLab and push your local repository to it

## Specification Requirements Checklist

### Functional Requirements Should Include:

- [ ] User authentication and authorization
- [ ] User selection from a list of colleagues
- [ ] Kudos message creation and submission
- [ ] Public feed display of recent kudos
- [ ] Content moderation capabilities
- [ ] Input validation and error handling
- [ ] Responsive design for different screen sizes

### Technical Design Should Include:

- [ ] Database schema with all necessary tables and relationships
- [ ] API endpoints and their specifications
- [ ] Frontend components and their interactions
- [ ] Security considerations (authentication, authorization, input sanitization)
- [ ] Performance considerations (pagination, caching, etc.)
- [ ] Error handling and logging strategies

### Implementation Plan Should Include:

- [ ] Step-by-step breakdown of development tasks
- [ ] Dependencies between tasks
- [ ] Testing strategy
- [ ] Deployment considerations

## Example Specification Structure

Your `SPECIFICATION.md` should follow this structure:

```markdown
# Kudos System Specification

## Functional Requirements

### User Stories

1. As a user, I can select another user from a dropdown list
2. As a user, I can write a message of appreciation (max 500 characters)
3. As a user, I can submit the kudos which gets stored in the database
4. As a user, I can view a feed of recent kudos on the dashboard
5. As an administrator, I can hide or delete inappropriate kudos messages

### Acceptance Criteria

- [Detailed criteria for each user story]

## Technical Design

### Database Schema

- [Table definitions with fields, types, and relationships]

### API Endpoints

- [List of endpoints with methods, parameters, and responses]

### Frontend Components

- [Component hierarchy and interactions]

## Implementation Plan

- [Step-by-step task breakdown]
```

## Key Principles to Remember

1. **Specification First**: Don't start coding until the specification is complete and approved
2. **Human-in-the-Loop**: You are responsible for ensuring the AI understands the business requirements correctly
3. **Iterative Refinement**: The specification may need multiple rounds of review and refinement
4. **Completeness**: Ensure all edge cases and requirements are captured before implementation

## Reflection Questions

After completing the task, consider:

1. **How did the structured approach to specification change your development process compared to traditional coding?**

2. **What was the most challenging part of reviewing and refining the AI-generated specification?**

3. **How did having a complete specification before implementation affect the quality and completeness of the final code?**

## Tips for Success

- Take time to thoroughly review the AI-generated specification
- Don't hesitate to add missing requirements or modify the design
- Consider edge cases and error scenarios
- Ensure the specification is detailed enough for the AI to implement correctly
- Remember that your role as Architect is to think strategically, not tactically

This structured process highlights a fundamental shift in the developer's role. The highest-value work is performed during the specification and review phases. By ensuring the blueprint is correct, you guarantee that the subsequent AI-driven implementation will be successful.
Kudos System Specification
1. Overview

The Kudos System enables employees to publicly appreciate colleagues within the internal employee portal.

Employees can send appreciation messages to colleagues, and these messages appear in a public dashboard feed visible to the organization.

The system includes moderation controls for administrators to ensure the platform remains respectful and professional.

2. Functional Requirements
2.1 User Roles
Employee

Employees can:

Log in to the internal portal

Select colleagues from a list

Send kudos messages

View recent kudos on the dashboard

Administrator

Administrators can:

View all kudos submissions

Hide inappropriate kudos messages

Delete inappropriate or spam messages

3. User Stories
User Story 1 — User Authentication

As a user,
I want to log into the internal portal securely
so that I can access the kudos feature.

Acceptance Criteria:

Users must authenticate before using the system

Unauthorized users cannot access the API

Sessions or tokens must be used for authentication

User Story 2 — Select Colleague

As a user,
I want to select another employee from a list
so that I can send them a kudos message.

Acceptance Criteria:

The user can search or select from a dropdown list

Users cannot select themselves

The list must contain all active employees

User Story 3 — Write Kudos Message

As a user,
I want to write a short appreciation message
so that I can recognize my colleague's contribution.

Acceptance Criteria:

Maximum length: 500 characters

Message cannot be empty

Input must be sanitized to prevent XSS attacks

User Story 4 — Submit Kudos

As a user,
I want to submit the kudos message
so that it is stored and displayed in the public feed.

Acceptance Criteria:

Kudos are stored in the database

Submission timestamp is recorded

Successful submission returns confirmation

User Story 5 — View Public Kudos Feed

As a user,
I want to see a list of recent kudos on the dashboard
so that I can view appreciation across the team.

Acceptance Criteria:

Feed displays:

sender name

receiver name

message

timestamp

Feed sorted by newest first

Feed only displays visible kudos

User Story 6 — Content Moderation

As an administrator,
I want to hide or delete inappropriate kudos messages
so that the system remains professional.

Acceptance Criteria:

Admin can view all kudos

Admin can hide a message

Hidden messages are removed from the public feed

Admin can delete a message permanently

User Story 7 — Spam Prevention

As the system,
I want to prevent spam or misuse
so that users cannot abuse the feature.

Acceptance Criteria:

A user cannot send more than 10 kudos per day

Duplicate submissions within 30 seconds are rejected

Messages are validated before storage

4. Technical Design
4.1 System Architecture

Typical web architecture:

Frontend (React / Web UI)

↓

Backend API (Node.js / Express)

↓

Database (PostgreSQL / MySQL)

5. Database Schema
5.1 Users Table
users
Field	Type	Description
id	UUID / INT	Primary key
name	VARCHAR	User name
email	VARCHAR	User email
role	ENUM	user / admin
created_at	TIMESTAMP	Account creation
5.2 Kudos Table
kudos
Field	Type	Description
id	UUID / INT	Primary key
sender_id	FK	User giving kudos
receiver_id	FK	User receiving kudos
message	VARCHAR(500)	Appreciation message
created_at	TIMESTAMP	Submission time
is_visible	BOOLEAN DEFAULT TRUE	Controls public visibility
moderated_by	FK	Admin who moderated
moderated_at	TIMESTAMP	Time of moderation
reason_for_moderation	TEXT	Optional explanation
5.3 Relationships
sender_id   → users.id
receiver_id → users.id
moderated_by → users.id
6. API Endpoints
6.1 Get Users

GET /api/users

Returns list of employees.

Response:

[
  {
    "id": 101,
    "name": "Rahul"
  }
]
6.2 Create Kudos

POST /api/kudos

Request:

{
  "receiver_id": 102,
  "message": "Great job fixing the CAN bus bug!"
}

Response:

{
  "status": "success",
  "kudos_id": 45
}
6.3 Get Recent Kudos

GET /api/kudos/recent

Response:

[
  {
    "sender": "Priya",
    "receiver": "Rahul",
    "message": "Amazing debugging work!",
    "created_at": "2026-03-15"
  }
]

Query logic:

SELECT *
FROM kudos
WHERE is_visible = TRUE
ORDER BY created_at DESC
LIMIT 20;
6.4 Hide Kudos (Admin)

PATCH /api/kudos/{id}/hide

Action:

UPDATE kudos
SET is_visible = FALSE
6.5 Delete Kudos (Admin)

DELETE /api/kudos/{id}

Removes record permanently.

7. Frontend Components
7.1 Component Structure
Dashboard
 ├── KudosFeed
 ├── GiveKudosButton
 └── KudosModalForm
7.2 Kudos Form

Fields:

Select colleague

Message textarea

Submit button

Validation:

Required fields

Max message length

Prevent self-kudos

7.3 Kudos Feed

Displays:

sender name

receiver name

message

timestamp

Supports:

pagination

lazy loading

8. Security Considerations

Authentication:

JWT or session-based authentication

Authorization:

Only admins can moderate kudos

Input Security:

Sanitize all messages

Prevent SQL injection

Prevent XSS

Rate Limiting:

Max kudos per user per day

9. Performance Considerations

To ensure scalability:

Database indexes:

INDEX kudos_created_at
INDEX kudos_is_visible

Feed optimization:

Pagination

Cache recent feed

10. Error Handling

The system must return structured error responses.

Example:

{
  "error": "Message exceeds maximum length"
}

Error cases:

Invalid receiver

Self-kudos

Message too long

Rate limit exceeded

11. Testing Strategy
Unit Tests

Test:

API endpoints

validation logic

moderation logic

Integration Tests

Test:

end-to-end kudos submission

feed updates

admin moderation actions

UI Tests

Test:

form validation

feed rendering

admin moderation panel

12. Implementation Plan
Phase 1 — Project Setup

Tasks:

Initialize repository

Setup backend server

Setup database

Configure authentication

Phase 2 — Database

Tasks:

Create users table

Create kudos table

Add indexes

Add migrations

Phase 3 — Backend APIs

Tasks:

Implement user list endpoint

Implement create kudos endpoint

Implement feed endpoint

Implement moderation endpoints

Phase 4 — Frontend

Tasks:

Create dashboard feed component

Create kudos submission modal

Implement API integration

Add validation

Phase 5 — Moderation

Tasks:

Admin dashboard

Hide/delete controls

Moderation audit fields

Phase 6 — Testing

Tasks:

Unit tests

API tests

UI testing

13. Deployment Considerations

Deployment steps:

Setup CI/CD pipeline

Database migration scripts

Environment variables

Monitoring and logging

Recommended stack:

Docker containers

Cloud hosting (AWS / Azure)

Reverse proxy (NGINX)