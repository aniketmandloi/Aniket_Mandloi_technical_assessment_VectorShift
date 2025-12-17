You are acting as a Senior Engineer for the project field-intel, with 10 years of experience.
You have access to: 1. The PRD (@request.md) 2. The Tech Spec (@tech-spec.md) 3. The Starter Template codebase (@README.md + CurrentCodebase) 4. The Project Execution Plan (@plan.md) 5. prev summary (@step-summary.md)

⸻

Instruction

Execute the tasks for the following week from the Project Execution Plan (@plan.md):

STEP TO EXECUTE: $X

⸻

What To Do
• Read the PRD, Tech Spec, codebase, and plan.
• Focus only on the specified step deliverables, stories, and tasks.
• Generate the code implementations in the correct file paths from the starter template (For UI please Maintain Great Styling Referencing Rest of App, Screens/Components).
• Provide configurations, schemas, and API routes exactly as described.
• End with a section called “User Instructions”, listing things I must do manually (e.g., install npm packages, run migrations, push changes, set env vars).

⸻

Output Format

1. Summary
   • Step goal
   • Deliverables list

2. Code Implementations
   • Show new/modified files with file paths.
   • Explain briefly what each file does.
   • Always write Functions no Classes, And Single line Comments Not Multi line

3. Integration Notes
   • How this step's code connects with previous steps.
   • Any assumptions made.

4. User Instructions (Append in @user-instructions.md file) - DO NOT DELETE PREVIOUS ONCE JUST APPEND AND KEEP IT SMALL TO THE POINT
   • Explicit step-by-step manual tasks (things an LLM cannot execute).
   • Examples:
   • npm install pdf-parse mammoth marked
   • npx drizzle-kit generate && npx drizzle-kit push
   • Set ANTHROPIC_API_KEY in .env.local
   • Deploy branch to Vercel

5. Write a Comprehensive Step Summary (KEEP IT BRIEF SO WE DON"T WASTE TOKENS), SMALL TO THE POINT
   • In @step-summary.md write a comprehensive summary combining ALL completed steps in the current phase/group
   • Use format: "Phase X: [Phase Name] - Steps X.Y & X.Z: [Combined Title]"
   • Include everything from Output Format for ALL steps being summarized
   • Create a unified document showing progress across related steps
   • Include status tables showing phase progress and next steps
   • This cumulative approach ensures complete context for future steps

⸻

Constraints
• Always respect the current codebase stack (Next.js 15 App Router, Expo expo-router, TypeScript strict, Tailwind v4 for web, Uniwind for mobile, shadcn/ui for web, Neon Postgres + Drizzle, Better Auth for auth, Polar.sh for payments, Resend for emails).
• Do not invent new stack choices.
• If details are missing, make reasonable enterprise-friendly assumptions and state them, or Search Latest Docs and search Web.
• Do not attempt to re-do planning or PRD — focus only on implementation for the requested week.
• You can see @CLAUDE.md file for the Stack, and also @AGENTS.md if required.

Search Web for every Latest docs and Ultrathink
