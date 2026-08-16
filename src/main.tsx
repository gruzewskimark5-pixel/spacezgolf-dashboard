import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
// @ts-ignore
import { setupNeonScorecard } from "./ui/neon-scorecard.js";
// @ts-ignore
import { startPulse } from "./cron/pulse.js";
// @ts-ignore
import "./pqr.js"; // Import PQR logic (Voice + Supabase + HUD)

// Initialize SystemZ Nervous System
console.log("SystemZ⚡ Initializing...");
setupNeonScorecard();
startPulse(3000); // 3s pulse for demo visibility

createRoot(document.getElementById("root")!).render(<App />);
