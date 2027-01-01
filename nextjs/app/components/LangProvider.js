"use client";

import { createContext, useContext } from "react";
import { makeT } from "../lib/lang";

const LangContext = createContext("bn");

export function LangProvider({ lang, children }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function useT() {
  return makeT(useContext(LangContext));
}
