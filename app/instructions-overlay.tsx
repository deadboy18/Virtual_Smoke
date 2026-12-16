"use client";

import { useState } from "react";

const steps = [
  { icon: "🤏", title: "Pick Up", desc: "Pinch the cigarette with your thumb and index finger" },
  { icon: "🤙", title: "Bring to Mouth", desc: "Move your hand towards your lips" },
  { icon: "😗", title: "Inhale", desc: "Purse your lips — the cigarette burns shorter" },
  { icon: "😮‍💨", title: "Exhale", desc: "Open your mouth to blow smoke, or wait 3s for nose smoke" },
];

export function InstructionsOverlay({ onDismiss }: { onDismiss?: () => void }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <div className="instructions-overlay" onClick={dismiss}>
      <div className="instructions-card" onClick={(e) => e.stopPropagation()}>
        <div className="instructions-header">
          <h1>🚬 Virtual Cigarette</h1>
          <p className="instructions-subtitle">Real-time AR smoking experience — powered by your camera</p>
        </div>

        <div className="instructions-steps">
          {steps.map((step, i) => (
            <div key={i} className="instruction-step">
              <div className="step-number">{i + 1}</div>
              <div className="step-icon">{step.icon}</div>
              <div className="step-text">
                <strong>{step.title}</strong>
                <span>{step.desc}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="instructions-footer">
          <p className="privacy-note">📷 Camera stays on your device — nothing is uploaded</p>
          <button className="start-button" onClick={dismiss}>
            Next — Choose Your Smoke
          </button>
          <p className="debug-hint">Press <kbd>D</kbd> for debug overlay</p>
        </div>
      </div>
    </div>
  );
}
