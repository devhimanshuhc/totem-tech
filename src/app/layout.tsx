import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Archivo({
	subsets: ["latin"],
	axes: ["wdth"],
	variable: "--font-display",
	display: "swap",
});

const serif = Instrument_Serif({
	subsets: ["latin"],
	weight: "400",
	style: ["normal", "italic"],
	variable: "--font-serif",
	display: "swap",
});

const mono = IBM_Plex_Mono({
	subsets: ["latin"],
	weight: ["400", "500"],
	variable: "--font-mono",
	display: "swap",
});

const body = Instrument_Sans({
	subsets: ["latin"],
	variable: "--font-body",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Totem Tech · Software that stops the leak",
	description:
		"Totem Tech is a software lab in Mumbai. Automations for enterprises, websites and apps for established businesses, and product teams for founders.",
	openGraph: {
		title: "Totem Tech · Software that stops the leak",
		description: "Automations, websites and apps, and product partnerships from a Mumbai software lab.",
		type: "website",
	},
};

export const viewport: Viewport = {
	themeColor: "#0e0d0c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable} ${body.variable}`}>
			<body>{children}</body>
		</html>
	);
}
