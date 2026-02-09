"use client";

import { useState } from "react";

type Effect = "vocal-removal" | "key-change" | "tempo" | "reverb";

export function EffectsPanel() {
  const [activeEffects, setActiveEffects] = useState<Set<Effect>>(new Set());
  const [keyShift, setKeyShift] = useState(0);
  const [tempo, setTempo] = useState(100);
  const [reverbLevel, setReverbLevel] = useState(0);

  const toggleEffect = (effect: Effect) => {
    setActiveEffects((prev) => {
      const next = new Set(prev);
      if (next.has(effect)) next.delete(effect);
      else next.add(effect);
      return next;
    });
  };

  const effects: { id: Effect; label: string; icon: string }[] = [
    { id: "vocal-removal", label: "Remove Vocals", icon: "🎤" },
    { id: "key-change", label: "Key Change", icon: "🎹" },
    { id: "tempo", label: "Tempo", icon: "⏱️" },
    { id: "reverb", label: "Reverb", icon: "🔊" },
  ];

  return (
    <div className="rounded-2xl border border-rose-400/20 bg-rose-950/30 p-4">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-rose-300/90">
        Karaoke Effects
      </h3>
      <div className="flex flex-wrap gap-2">
        {effects.map(({ id, label, icon }) => (
          <button
            key={id}
            onClick={() => toggleEffect(id)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              activeEffects.has(id)
                ? "bg-rose-500 text-white"
                : "bg-rose-900/40 text-rose-300 hover:bg-rose-800/50"
            }`}
          >
            {icon} {label}
          </button>
        ))}
      </div>
      {activeEffects.has("key-change") && (
        <div className="mt-4">
          <label className="block text-xs text-rose-400/80">
            Semitones: {keyShift > 0 ? "+" : ""}{keyShift}
          </label>
          <input
            type="range"
            min={-12}
            max={12}
            value={keyShift}
            onChange={(e) => setKeyShift(Number(e.target.value))}
            className="mt-1 w-full accent-rose-500"
          />
        </div>
      )}
      {activeEffects.has("tempo") && (
        <div className="mt-4">
          <label className="block text-xs text-rose-400/80">
            Tempo: {tempo}%
          </label>
          <input
            type="range"
            min={50}
            max={150}
            value={tempo}
            onChange={(e) => setTempo(Number(e.target.value))}
            className="mt-1 w-full accent-rose-500"
          />
        </div>
      )}
      {activeEffects.has("reverb") && (
        <div className="mt-4">
          <label className="block text-xs text-rose-400/80">
            Reverb: {reverbLevel}%
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={reverbLevel}
            onChange={(e) => setReverbLevel(Number(e.target.value))}
            className="mt-1 w-full accent-rose-500"
          />
        </div>
      )}
    </div>
  );
}
