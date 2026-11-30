import { Audience } from "@/components/Audience";
import { Blocks } from "@/components/Blocks";
import { Contact } from "@/components/Contact";
import { DaySection } from "@/components/DaySection";
import { Footer } from "@/components/Footer";
import { FunnelPanel } from "@/components/FunnelPanel";
import { Hero } from "@/components/Hero";
import { LeakCalculator } from "@/components/LeakCalculator";
import { Motion } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { Pointer } from "@/components/Pointer";
import { Preloader } from "@/components/Preloader";
import { Proof } from "@/components/Proof";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Statement } from "@/components/Statement";
import { WordmarkFit } from "@/components/WordmarkFit";
import { AudienceProvider } from "@/lib/audience";

export default function Home() {
	return (
		<AudienceProvider>
			<a href="#main" className="skip">
				Skip to content
			</a>
			<Preloader />
			<SmoothScroll />
			<Nav />
			<main id="main">
				<Hero />
				<Statement />
				<Audience />
				<LeakCalculator />
				<Blocks />
				<DaySection />
				<Proof />
				<Contact />
			</main>
			<Footer />
			<Motion />
			<WordmarkFit />
			<Pointer />
			<FunnelPanel />
		</AudienceProvider>
	);
}
