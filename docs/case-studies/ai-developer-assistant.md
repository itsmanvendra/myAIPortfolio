# AI Developer Assistant - DevPilot

Status: In-progress public prototype - approximately half complete as of 2026-08-12. Architecture details and final functionality will be reviewed after the next development milestone.

Project type: Personal product  
Stack: React, TypeScript, Node.js, Express, OpenAI API  
Live demo: https://my-dev-pilot-7vy3.vercel.app/

## Summary

DevPilot is an in-progress AI-powered developer workspace for generating, explaining, debugging, and refactoring code. It combines a project explorer, code editor, and contextual assistant in one interface so developers can inspect a file and ask questions without moving between separate tools.

The intended product scope includes real-time streaming responses, authentication, persistent conversation history, Markdown rendering, syntax highlighting, and project file imports. The public prototype currently demonstrates the workspace and core interaction direction; final implementation details will be verified after development continues.

## The problem

General-purpose chat interfaces can answer programming questions, but developers often need to repeatedly copy code, explain project structure, and re-establish file context.

DevPilot explores a more focused workflow:

- Keep the project structure visible.
- Keep the selected source file visible.
- Make the assistant's active file context explicit.
- Separate explanation and code-generation intent.
- Stream responses so the user receives immediate feedback.
- Present code-heavy responses with readable formatting and syntax highlighting.

## Verified interface

The public demo currently presents three resizable areas:

### Explorer

- Displays the active project and nested file structure.
- Imports a local folder.
- Creates new files and folders.
- Opens files in the editor.

### Editor

- Displays the active file in a code-focused editor.
- Shows open-file context and the current file path.
- Keeps the source visible while the user works with the assistant.

### Assistant

- Provides explicit Explain and Generate modes.
- Shows the current file and context scope.
- Offers model selection.
- Accepts questions about the active file.
- Streams AI responses.
- Clears the current assistant interaction.

## User flow

1. Import a local project folder or use the sample project.
2. Browse the explorer and open a source file.
3. Review or edit the file in the central editor.
4. Choose Explain or Generate mode.
5. Select an available model.
6. Ask a question about the active file.
7. Read the streamed Markdown response and continue the conversation.

## Manvendra's ownership

- Built the AI developer assistant as a personal project.
- Created the project explorer, code editor, and assistant workspace.
- Integrated OpenAI APIs.
- Implemented real-time response streaming.
- Implemented authentication and persistent conversation history.
- Added Markdown rendering and syntax highlighting.
- Added project file import support.

## Product and frontend decisions

### Three-pane workspace

Separating the explorer, editor, and assistant preserves the mental model of a development environment. The user can understand where a file sits, inspect its contents, and see what context the assistant is using.

### Explicit assistant modes

Explain and Generate modes communicate intent before a request is sent. This reduces ambiguity between educational responses and code-producing responses.

### Streaming responses

Streaming provides immediate feedback for responses that may contain longer explanations or generated code. The interface needs to handle waiting, incremental content, completion, errors, and user follow-up cleanly.

### Code-focused response presentation

Markdown rendering and syntax highlighting make mixed prose and code answers easier to scan and reuse.

### Persistent conversations

Authentication and saved conversation history allow users to return to earlier development discussions instead of treating every visit as a new session.

## Safe architecture summary

```text
Local project or sample files
            |
            v
 Explorer -> Active file -> Code editor
                            |
                            v
                 Explain / Generate request
                            |
                            v
                  Node.js + Express layer
                            |
                            v
                       OpenAI API
                            |
                            v
              Streamed Markdown/code response
                            |
                            v
                Persistent conversation history
```

## Confirm before finalizing

The following implementation details cannot be safely inferred from the public interface or resume:

- Authentication provider and session approach
- Database used for conversation persistence
- Streaming transport, such as SSE, streamed fetch, or WebSockets
- How files are read and represented after local-folder import
- How relevant file context is selected and sent to the model
- Maximum project or file size
- Whether user files are stored, processed temporarily, or kept only in the browser
- Error, retry, rate-limit, and model-fallback behaviour
- Deployment architecture
- Testing strategy

## Current outcome

- Built a public, in-progress prototype.
- Demonstrates an integrated project explorer, editor, and contextual assistant workflow.
- Establishes the interaction direction for generation, explanation, debugging, and refactoring use cases.

The project is approximately half complete. No adoption or usage metric has been supplied, so the portfolio should present it as an active product and engineering exploration rather than a finished product or proven user-impact story.
