import ScrollToTopButton from "@/components/Global/ScrollToTop/ScrollToTopButton";
import About from "@/components/Homepage/About/About";
import Blog from "@/components/Homepage/Blog/Blog";
import Clientele from "@/components/Homepage/Clientele/Clientele";
import FAQ from "@/components/Homepage/FAQ/FAQ";
import GooeyHero from "@/components/Homepage/GooeyHero/GooeyHero";
import Hero from "@/components/Homepage/Hero/Hero";
import Industries from "@/components/Homepage/Industries/Industries";
import InquiryForm from "@/components/Homepage/InquiryForm/InquiryForm";
import ProcessNew from "@/components/Homepage/ProcessNew/ProcessNew";
import Projects from "@/components/Homepage/Projects/Projects";
import Services from "@/components/Homepage/Services/Services";
import LazyStatistics from "@/components/Homepage/Statistics/LazyStatistics";
import Statistics from "@/components/Homepage/Statistics/Statistics";
import Testimonials from "@/components/Homepage/Testimonials/Testimonials";
import WhyChooseUs from "@/components/Homepage/WhyChooseUs/WhyChooseUs";

export default function Home() {
    return (
        <>
            <Hero />   
            {/* <GooeyHero /> */}
            <Testimonials />
            <Clientele />
            <About />
            <Services />
            <Industries />
            <WhyChooseUs />
            <ProcessNew />
            <Projects />
            {/* <Statistics /> */}
            <LazyStatistics />
            <Blog />
            <FAQ />
            <InquiryForm />

            <ScrollToTopButton />
        </>
    );
}