import type { Metadata } from "next";
import { Anton, Strichpunkt_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Global/Footer/Footer";
import Header from "@/components/Global/Header/Header";
import { cn } from "@/lib/utils";
import RefreshToTop from "@/lib/RefreshToTop";


const strichpunktSans = Strichpunkt_Sans({
    subsets: ["latin"],
    // weight: ["400", "500", "600", "700", "800"],
    weight: ["400", "500", "600", "700", "800", "900"],
    variable: "--font-strichpunkt",
    display: "swap",
    adjustFontFallback: false,
	fallback: ["system-ui", "arial", "sans-serif"],
});

const anton = Anton({
	subsets: ["latin"],
	weight: "400",
	variable: "--font-anton",
	display: "swap",
});

export const metadata: Metadata = {
	title: "RarePixels Design | Thinking of an Idea is Easy but Make them Happen is Rare",
	description: "Unleash the full potential of your brand with RarePixels Design LLP, a creative powerhouse offering unparalleled UI/UX design, web and mobile app development, and branding solutions. Our skilled team of digital enthusiasts has consistently elevated businesses of all sizes. With an unmatched ability to envision and construct engaging user experiences, we bring your digital vision to life confidently, propelling your brand to new heights.",
	robots: {
		index: false,
		follow: false,
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className={cn("h-full", "antialiased", strichpunktSans.variable, anton.variable, "font-sans", )} >
			<body className="min-h-full flex flex-col">
				<RefreshToTop />

				<Header />

				<main>
					{children}
				</main>
				
				<Footer />
			</body>
		</html>
	);
}
