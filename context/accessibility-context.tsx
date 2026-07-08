import React, { createContext, useContext, useState } from "react";

type AccessibilitySettingsType = {
  highContrast: boolean;
  largeText: boolean;
  voiceFeedback: boolean;
  setHighContrast: (value: boolean) => void;
  setLargeText: (value: boolean) => void;
  setVoiceFeedback: (value: boolean) => void;
};

const AccessibilityContext = createContext<AccessibilitySettingsType | null>(null);

export const AccessibilityProvider = ({ children }: { children: React.ReactNode }) => {
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState(false);

  return (
    <AccessibilityContext.Provider
      value={{ highContrast, largeText, voiceFeedback, setHighContrast, setLargeText, setVoiceFeedback }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) throw new Error("useAccessibility must be used inside AccessibilityProvider");
  return context;
};
