"use client";

import { createContext, useContext } from "react";

const HiddenProjects = createContext([]);

export const HiddenProjectsProvider = HiddenProjects.Provider;
export const useHiddenProjects = () => useContext(HiddenProjects);
