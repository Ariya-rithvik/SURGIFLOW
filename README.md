<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: [https://ai.studio/apps/drive/1PK9fWxZIfq7urjKb0VQ8vyHleRzQ4Qz1](https://ai.studio/apps/drive/1PK9fWxZIfq7urjKb0VQ8vyHleRzQ4Qz1?fullscreenApplet=true)

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
Conversation with Gemini
https://public.tableau.com/authoring/Chart_17682311829280/Sheet1#1 give me the code

Here is the complete code with your specific URL inserted.

I have converted the Authoring link you provided into the correct View link (.../views/Chart_17682311829280/Sheet1) so it works for embedding.

Instructions
Copy the code below and save it as an .html file (e.g., dashboard.html).

Open it in your browser.

Click the "Simulate Rupture" button to test the crash effect.

HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SurgiFlow AI - Live Monitor</title>
    
    <script type="module" src="https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js"></script>

    <style>
        /* DASHBOARD STYLING (Dark Mode) */
        body {
            background-color: #050505; /* Deep black background */
            color: #e0e0e0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }

        /* The Main Container */
        .monitor-card {
            background-color: #111;
            border: 1px solid #333;
            border-radius: 12px;
            padding: 24px;
            width: 90%;
            max-width: 1100px;
            box-shadow: 0 0 30px rgba(0, 0, 0, 0.9);
            position: relative;
        }

        /* Header Section */
        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            border-bottom: 1px solid #333;
            padding-bottom: 15px;
        }

        .title-group h3 {
            margin: 0;
            font-weight: 600;
            letter-spacing: 1.5px;
            color: #4db8ff; /* Cyber blue */
            text-transform: uppercase;
            font-size: 1.1rem;
        }

        .title-group span {
            font-size: 0.8rem;
            color: #666;
            margin-top: 4px;
            display: block;
        }

        /* The Rupture Simulation Button */
        .rupture-btn {
            background-color: #2a0000;
            color: #ff4d4d;
            border: 1px solid #ff3333;
            padding: 12px 24px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 700;
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: all 0.3s ease;
            box-shadow: 0 0 10px rgba(255, 0, 0, 0.1);
        }

        .rupture-btn:hover {
            background-color: #cc0000;
            color: white;
            box-shadow: 0 0 20px rgba(255, 0, 0, 0.6);
            transform: scale(1.02);
        }

        .rupture-btn:active {
            transform: scale(0.98);
        }
    </style>
</head>
<body>

<div class="monitor-card">
    <div class="header">
        <div class="title-group">
            <h3>Intraoperative Master Stream</h3>
            <span>Correlation: Hemodynamic Stability vs. Surgical Pace</span>
        </div>
        
        <button class="rupture-btn" onclick="triggerRupture()">
            ⚠ Simulate Rupture
        </button>
    </div>

    <tableau-viz id="vitalsViz"
        src="https://public.tableau.com/views/Chart_17682311829280/Sheet1"
        height="500px"
        width="100%"
        toolbar="hidden"
        hide-tabs>
    </tableau-viz>
</div>

<script>
    // FUNCTION: Switches the Tableau Parameter to "Critical"
    async function triggerRupture() {
        const viz = document.getElementById("vitalsViz");
        
        if (!viz) {
            console.error("Graph element not found!");
            return;
        }

        try {
            console.log("Initiating Protocol Violation...");
            
            // 1. Send the command to Tableau
            // matches Parameter: "Patient Condition" | Value: "Critical"
            await viz.workbook.changeParameterValueAsync("Patient Condition", "Critical");
            
            console.log("Graph updated: Critical State Active");
            
            // 2. Visual Feedback for the user
            const btn = document.querySelector('.rupture-btn');
            btn.innerText = "CRITICAL STATE ACTIVE";
            btn.style.backgroundColor = "#ff0000";
            btn.style.color = "white";
            
            alert("⚠️ ALERT: Patient Vitals are Crashing! Immediate intervention required.");
            
        } catch (error) {
            console.error("Failed to update graph:", error);
            alert("Error: Could not connect to Tableau. Check console for details.");
        }
    }
</script>

</body>
</html>
Important Note on Colors
If the graph still looks white inside the dark card:

Go back to Tableau (Edit mode).

Right-click the graph background > Format.

Set Worksheet Shading to Black.

Set Font Color to White (so axes are visible).

Publish again. The code above will automatically update to show the new colors (you might need to refresh your browser).

just read after you read say i have read every files

I have read every file. I'm ready to proceed with any modifications or questions you have about the project.

all card vhart embed are inside components folderand inside services folder gemini gestureService

It is great that you have the project structure set up! Since you already have the @tableau/embedding-api installed in your package.json, we can integrate the dark-mode Tableau graph directly into your React app.

Here are the two files you need to update to replace the dummy chart with your real interactive Tableau visualization.

1. Update src/components/TableauEmbed.tsx
This component will now wrap your specific Tableau Public visualization and handle the "Rupture" switch.
Tableau Component
Jan 12, 9:12 PM

2. Update src/App.tsx
We need to:

Import the new TableauEmbed.

Add a state for patientCondition.

Add the "Simulate Rupture" button.

Replace the old TableauChart with TableauEmbed.

Main Application
Jan 12, 9:10 PM
Quick Summary
Updated TableauEmbed.tsx: It now accepts a condition prop. When this prop changes, it tells your Tableau chart to switch between "Stable" and "Critical" using the Parameter logic we built earlier.

Updated App.tsx:

Added a "⚠ Simulate Rupture" button in the header.

Clicking it toggles the patientCondition state.

This state is passed to TableauEmbed to trigger the graph crash.

It also plays a voice warning ("Hemodynamic instability detected").

Ready to demo! Just click the "Simulate Rupture" button on your site, and the graph should instantly flatline/spike based on your Tableau logic.

Your uploads may be too large for the best results. Learn moreOpens in a new window
ok but i think i want everything in the screen shot to happen it should be in ai studio because it uses ai model gemini we can give the tableau graph as extra one graph below it just for the sake of we are using tableau i want code that alone so that i will give the prompt to ai studio so that just add this one graph below all like adjustable

Here is the updated src/App.tsx.

I have restored your original AI-powered TableauChart (the one from the screenshot) to the center dashboard so the "Gemini/AI Studio" look is preserved.

Then, I added the real TableauEmbed as an adjustable "Master Analytics Node" section at the very bottom of the page. I also updated the layout to allow scrolling so everything fits comfortably.

Your uploads may be too large for the best results. Learn moreOpens in a new window
no i want the code of the graph so that i will give ai studio that will take care of it

Here is the specific, self-contained code for the Tableau Graph component. You can provide this file to AI Studio, and it will handle the integration.

This component is designed to be "drop-in" ready. It wraps the Tableau Embedding API and handles the "Stable" vs "Critical" switch automatically via props.

i want just whatever we have done through the tableau that code i want

This is the exact, self-contained code for the Tableau integration we built. You can copy this file and give it to AI Studio.

It handles loading the graph and the "Stable" vs "Critical" switching logic automatically.

ok i have evrything can you give the project detail ofit like description

Based on the code we have built and the files you uploaded, here is a comprehensive Project Description.

You can use this text for your GitHub README, your Hackathon Presentation, or as a System Prompt for AI Studio to help it understand your project context.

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
