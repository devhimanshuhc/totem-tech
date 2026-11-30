"use client";

import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import type { AudienceId } from "./content";

type Ctx = {
	audience: AudienceId | null;
	setAudience: (a: AudienceId) => void;
	estimate: string | null;
	setEstimate: (e: string | null) => void;
};

const AudienceContext = createContext<Ctx | null>(null);

export function AudienceProvider({ children }: { children: ReactNode }) {
	const [audience, setAudience] = useState<AudienceId | null>(null);
	const [estimate, setEstimate] = useState<string | null>(null);
	const value = useMemo(() => ({ audience, setAudience, estimate, setEstimate }), [audience, estimate]);
	return <AudienceContext.Provider value={value}>{children}</AudienceContext.Provider>;
}

export function useAudience() {
	const ctx = useContext(AudienceContext);
	if (!ctx) throw new Error("useAudience must be used inside AudienceProvider");
	return ctx;
}
