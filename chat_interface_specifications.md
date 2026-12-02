We are going to build a chat interface that communicates with a real language model.

We will use Groq and access it via an API.

## Interface Objective

1. Allow the user to write messages and receive responses from the AI
2. Make usage data (tokens) visible in the interface
3. Ensure the data is measurable and always up to date

## What the Interface Must Include

### General Layout
- Occupy the entire window (full height)
- Main chat area on the left/center
- Right sidebar (~280px) for metrics
- Fixed bottom bar with text field and send button

### Chat Area
- Scrollable list of messages with the most recent at the bottom
- User messages aligned to the right (blue/dark bubble)
- Assistant messages aligned to the left (gray/light bubble)
- Each assistant message must display a small label with `qwen/qwen3.8-27b` above the bubble
- Loading indicator: while waiting for a response, display "Thinking..." with a pulsing dots animation in an assistant-style bubble
- Error banner: if the API fails, display a red/orange banner at the top with a readable message and a button to close it
- "Clear conversation" button as a small link/text at the top

### Input Bar (Bottom)
- Text input occupying all available space (flex-grow), with rounded corners
- "Send" button on the right
- Input and button must be disabled while waiting for a response
- Pressing Enter must send the message
- Placeholder for the input indicating "Type your message..."

### Metrics Sidebar (Right, 280px)
- Title: "Session statistics"
- Four cards or panels with numeric values:
  1. **Prompt tokens** (accumulated)
  2. **Completion tokens** (accumulated)
  3. **Total tokens** (prompt + completion, slightly larger and bold)
  4. **Response time** (last time, in seconds)
- All values must start at 0
- At the end of the sidebar, a small link "Reset statistics"

### Interface State Management
- Use `useState` to manage:
  - List of messages
  - Text field value
  - Loading state (thinking/waiting)
  - Metric values (accumulated tokens, response time)
- Use `useEffect` to load conversation history from `localStorage` when mounting the component
- Include a placeholder for the API Key (empty string or "API_KEY") to be modified later

### Technical Notes
- Must use "use client"
- Technology: React / Next.js (App Router) + Tailwind CSS
- Dark theme (dark background, light text)
- Clean and modern design
- Responsive: the sidebar must collapse or move below the chat on screens smaller than 768px
- Include `// TODO:` comments at these points:
  - `// TODO: fetch call to Groq API`
  - `// TODO: save history to localStorage`
  - `// TODO: load history from localStorage`
  - `// TODO: accumulate tokens after each response`
  - `// TODO: calculate response time`
- **DO NOT include functional logic for fetch, persistence, or token accumulation** — only the visual interface with the components ready