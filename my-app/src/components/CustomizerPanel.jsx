import React from "react";

export default function CustomizerPanel({ settings, onChange }) {
  return (
    <div className="panel">
      <h2>🎨 Theme Customizer</h2>

      <label>Primary Color</label>
      <input
        type="color"
        value={settings.primaryColor}
        onChange={(e) => onChange("primaryColor", e.target.value)}
      />

      <label>Background Color</label>
      <input
        type="color"
        value={settings.backgroundColor}
        onChange={(e) => onChange("backgroundColor", e.target.value)}
      />

      <label>Font Family</label>
      <select
        value={settings.fontFamily}
        onChange={(e) => onChange("fontFamily", e.target.value)}
      >
        <option>Arial</option>
        <option>Georgia</option>
        <option>Courier New</option>
        <option>Times New Roman</option>
        <option>Verdana</option>
      </select>

      <label>Font Size</label>
      <input
        type="number"
        value={settings.fontSize}
        onChange={(e) => onChange("fontSize", e.target.value)}
      />

      <label>Header Title</label>
      <input
        type="text"
        value={settings.titleText}
        onChange={(e) => onChange("titleText", e.target.value)}
      />
    </div>
  );
}
