import React from "react";

export default function PreviewArea({ settings }) {
  const previewStyle = {
    backgroundColor: settings.backgroundColor,
    color: settings.primaryColor,
    fontFamily: settings.fontFamily,
    fontSize: `${settings.fontSize}px`,
    transition: "all 0.3s ease",
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    minHeight: "400px",
  };

  return (
    <div className="preview" style={previewStyle}>
      <h1>{settings.titleText}</h1>
      <p>
        This is a live preview area. Adjust the settings on the left panel to
        customize your theme!
      </p>
      <button
        style={{
          backgroundColor: settings.primaryColor,
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          marginTop: "20px",
        }}
      >
        Click Me
      </button>
    </div>
  );
}
