

This contains everything you need to run your app locally.

View your app in AI Studio: [https://ai.studio/apps/drive/1PK9fWxZIfq7urjKb0VQ8vyHleRzQ4Qz1](https://ai.studio/apps/drive/1PK9fWxZIfq7urjKb0VQ8vyHleRzQ4Qz1?fullscreenApplet=true)

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
🏥 SurgiFlow AI v4 - Aegis Assistant
The "Iron Man" HUD for Surgeons: A Multi-Modal Intraoperative Command Center.

📖 Project Overview
SurgiFlow AI is a next-generation surgical dashboard designed to act as an intelligent "safety layer" (Aegis) during complex procedures. It fuses live telemetry, voice commands, computer vision, and predictive analytics to assist surgical teams.

The core innovation is the "Master Analytics Node"—a deep integration with Tableau that reacts in real-time to the patient's physiological state (e.g., automatically switching visualization modes when a vessel rupture is detected).

✨ Key Features
1. 🧠 The "Surgical Brain" (Powered by Google Gemini)
Real-time Plan Validation: The surgeon speaks their intent (e.g., "Clamping the aorta"). Gemini analyzes current vitals and warns if the action is unsafe.

Protocol Dissent: If the patient crashes, the AI actively interrupts with voice commands (via Web Speech API) to suggest emergency protocols.

Context Awareness: Supports multiple surgery types (Cardiac Transplant, Craniotomy, Trauma).

2. 📊 Master Analytics Node (Tableau Integration)
Deep Embedding: Uses the Tableau Embedding API v3 to render a custom "Dark Mode" medical monitor.

Dynamic Parameter Switching: The React app controls the Tableau workbook.

Stable Mode: Shows normal sinus rhythm and BP trends.

Critical Mode: Triggered by the "Simulate Rupture" event, this instantly sends a command to Tableau to switch the data stream to a "Crash/Flatline" scenario.

3. 🎙️ & 👁️ Multi-Modal Interface
Voice Command: Hands-free interaction for sterile environments.

Vision System (Simulated): A camera feed placeholder (ready for MediaPipe integration) to track surgical tools and anatomical markers.

Audio Response: Text-to-Speech feedback for "Eyes-Free" updates.

4. ⚡ "Rupture" Simulation (Hackathon Demo)
A dedicated "Simulate Rupture" button instantly creates a chaotic event:

Vitals (HR/BP) spike and drop randomly.

The UI flashes red (Critical State).

The Tableau Graph mechanically switches to show the patient crashing.

The AI screams a warning via TTS.

🛠️ Technical Stack
Frontend: React 19 (Vite), TypeScript

Styling: Tailwind CSS (Dark Mode, Glassmorphism, Neon Aesthetics)

AI Model: Google Gemini 1.5 Pro / Flash (via @google/genai)

Analytics Engine: Tableau Public + Tableau Embedding API v3

Charting (Secondary): Recharts (for historical waveform data)

State Management: React Hooks (useState, useEffect, useRef)

📂 File Structure Highlights
src/App.tsx: The main controller. Handles the "Stable/Critical" state, the simulation timer, and voice synthesis.

src/components/TableauEmbed.tsx: The custom component that bridges React and Tableau. It watches the condition prop and calls viz.workbook.changeParameterValueAsync("Patient Condition", ...) to animate the graph.

src/services/gemini.ts: The prompt engineering layer. It constructs a context-aware prompt for Gemini to evaluate surgical safety.

src/services/gestureService.ts: (Optional) MediaPipe integration for hand gesture recognition.

🚀 How to Run (Demo Flow)
Initialize: The dashboard loads in "Aegis Protocol Active" mode (Stable).

Monitor: Watch the live Tableau graph tracking stable vitals.

Consult: Type or speak a plan (e.g., "Proceeding with incision"). The AI confirms safety.

The Twist: Click "⚠ SIMULATE RUPTURE".

Visual: The Tableau graph crashes.

Audio: "Hemodynamic instability detected!"

AI: The "Surgical Brain" widget turns red and suggests emergency cross-clamping.

Visual: The Tableau graph crashes.

Audio: "Hemodynamic instability detected!"

AI: The "Surgical Brain" widget turns red and suggests emergency cross-clamping.
