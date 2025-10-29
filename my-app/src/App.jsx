import React, { useState, useEffect } from "react";
import CustomizerPanel from "./components/CustomizerPanel.jsx";
import PreviewArea from "./components/PreviewArea.jsx";
import "./App.css";

function App() {
  const [settings, setSettings] = useState({
    primaryColor: "#3498db",
    backgroundColor: "#f5f5f5",
    fontFamily: "Arial",
    fontSize: 18,
    titleText: "Welcome to My Theme Customizer",
  });

  // Load saved settings
  useEffect(() => {
    const saved = localStorage.getItem("themeSettings");
    if (saved) setSettings(JSON.parse(saved));
  }, []);

  // Update settings
  const handleChange = (key, value) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    localStorage.setItem("themeSettings", JSON.stringify(updated));
  };

  return (
    <div className="app-container">
      <CustomizerPanel settings={settings} onChange={handleChange} />
      <PreviewArea settings={settings} />
    </div>
  );
}

export default App;
