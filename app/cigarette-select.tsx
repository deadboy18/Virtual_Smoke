"use client";

import { useState } from "react";
import { CIGARETTE_TYPES, type CigaretteConfig } from "./lib/cigarette-types";

function CigarettePack({ config, selected, onSelect }: { config: CigaretteConfig; selected: boolean; onSelect: () => void }) {
  const { packColors: c } = config;
  return (
    <button
      className={`cig-pack ${selected ? "cig-pack-selected" : ""}`}
      style={{
        "--pack-bg": c.bg,
        "--pack-accent": c.accent,
        "--pack-text": c.text,
        "--pack-border": c.border,
      } as React.CSSProperties}
      onClick={onSelect}
    >
      <div className="pack-art">
        <div className="pack-stripe" />
        <div className="pack-cig-preview">
          <div className="mini-cig">
            <div className="mini-paper" style={{ background: `#${config.paperColor.toString(16).padStart(6, "0")}` }} />
            {config.filterLength > 0 && (
              <div className="mini-filter" style={{ background: `#${config.filterColor.toString(16).padStart(6, "0")}` }} />
            )}
            <div className="mini-ember" />
          </div>
        </div>
        <div className="pack-label">
          <span className="pack-name">{config.name}</span>
        </div>
      </div>
      <span className="pack-tagline">{config.tagline}</span>
      {selected && <div className="pack-check">✓</div>}
    </button>
  );
}

interface Props {
  onSelect: (id: string) => void;
  initialId?: string;
}

export function CigaretteSelect({ onSelect, initialId = "classic" }: Props) {
  const [selectedId, setSelectedId] = useState(initialId);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleConfirm = () => {
    onSelect(selectedId);
    setDismissed(true);
  };

  return (
    <div className="select-overlay" onClick={handleConfirm}>
      <div className="select-card" onClick={(e) => e.stopPropagation()}>
        <h2 className="select-title">Choose Your Smoke</h2>
        <p className="select-subtitle">Pick a cigarette style</p>

        <div className="pack-grid">
          {CIGARETTE_TYPES.map((config) => (
            <CigarettePack
              key={config.id}
              config={config}
              selected={config.id === selectedId}
              onSelect={() => { setSelectedId(config.id); onSelect(config.id); }}
            />
          ))}
        </div>

        <button className="select-confirm" onClick={handleConfirm}>
          Light Up
        </button>
      </div>
    </div>
  );
}
