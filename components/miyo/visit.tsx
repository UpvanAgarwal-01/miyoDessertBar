"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/** The cup a visitor built at the bar, carried through the rest of their visit */
export type Creation = {
  base: string;
  baseImage: string;
  tint: string;
  toppings: string[];
  grams: number;
};

type Visit = {
  creation: Creation | null;
  saveCreation: (c: Creation) => void;
  /** True while the cup builder is open (the page is held still) */
  building: boolean;
  setBuilding: (b: boolean) => void;
};

const VisitContext = createContext<Visit | null>(null);

export function VisitProvider({ children }: { children: ReactNode }) {
  const [creation, setCreation] = useState<Creation | null>(null);
  const [building, setBuilding] = useState(false);
  const saveCreation = useCallback((c: Creation) => setCreation(c), []);
  const value = useMemo(() => ({ creation, saveCreation, building, setBuilding }), [creation, saveCreation, building]);
  return <VisitContext.Provider value={value}>{children}</VisitContext.Provider>;
}

/** Works outside the homepage too: there's simply no visit in progress */
export function useVisit(): Visit {
  return (
    useContext(VisitContext) ?? {
      creation: null,
      saveCreation: () => {},
      building: false,
      setBuilding: () => {},
    }
  );
}

/** Smoothly scroll to one of the visit's stops */
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top, behavior: "smooth" });
}
