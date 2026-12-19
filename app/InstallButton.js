"use client";
import { useEffect, useState } from "react";

export default function InstallButton() {
  const [promptEvent, setPromptEvent] = useState(null);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js");
    }
    const handler = (e) => {
      e.preventDefault();
      setPromptEvent(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (!promptEvent) return null;

  return (
    <button
      onClick={async () => {
        promptEvent.prompt();
        await promptEvent.userChoice;
        setPromptEvent(null);
      }}
      style={{
        position: "fixed", bottom: 20, left: 20, right: 20, zIndex: 99,
        padding: 16, border: 0, borderRadius: 16,
        background: "#2b3bff", color: "white", fontSize: 17,
        boxShadow: "0 12px 30px rgba(0,0,0,.25)",
      }}
    >
      📲 Installer NovaMarket
    </button>
  );
}
