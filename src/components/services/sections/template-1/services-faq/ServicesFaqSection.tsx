"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import gsap from "gsap";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, } from "@/components/ui/accordion";
import { ServiceFaqSectionData } from "@/types/service";
import './servicesfaq.css'

interface FaqProps {
  data: ServiceFaqSectionData;
}

const Faq = ({ data }: FaqProps) => {
  const [expanded, setExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const faqListRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);

  const visibleCount = data.initialVisibleCount ?? 5;
  const baseFaqs = data.items.slice(0, visibleCount);
  const extraFaqsData = data.items.slice(visibleCount);

  const handleToggle = () => {
    const faqList = faqListRef.current;
    if (!faqList || isAnimatingRef.current) return;

    isAnimatingRef.current = true;
    gsap.killTweensOf(faqList);
    gsap.killTweensOf(faqList.querySelectorAll<HTMLElement>(".extra-faq"));

    if (!expanded) {
      const startHeight = faqList.offsetHeight;
      flushSync(() => {
        setShowAll(true);
        setExpanded(true);
      });

      const endHeight = faqList.scrollHeight;
      const extraFaqs = faqList.querySelectorAll<HTMLElement>(".extra-faq");
      gsap.set(faqList, { height: startHeight, overflow: "hidden" });
      gsap.set(extraFaqs, { opacity: 0 });

      gsap
        .timeline({
          onComplete: () => {
            gsap.set(faqList, {
              height: "auto",
              overflow: "visible",
              clearProps: "willChange",
            });
            gsap.set(extraFaqs, { clearProps: "opacity,willChange" });
            isAnimatingRef.current = false;
          },
        })
        .to(faqList, {
          height: endHeight,
          duration: 1,
          ease: "power3.inOut",
          willChange: "height",
        })
        .to(
          extraFaqs,
          {
            opacity: 1,
            duration: 1,
            stagger: 0.05,
            ease: "power2.out",
            willChange: "opacity",
          },
          0.2
        );
    } else {
      const baseFaqEls = faqList.querySelectorAll<HTMLElement>(".base-faq");
      const extraFaqs = faqList.querySelectorAll<HTMLElement>(".extra-faq");
      const lastBaseFaq = baseFaqEls[baseFaqEls.length - 1];
      if (!lastBaseFaq) {
        isAnimatingRef.current = false;
        return;
      }

      const startHeight = faqList.offsetHeight;
      const faqListRect = faqList.getBoundingClientRect();
      const lastBaseRect = lastBaseFaq.getBoundingClientRect();
      const endHeight = lastBaseRect.bottom - faqListRect.top;
      gsap.set(faqList, { height: startHeight, overflow: "hidden" });

      gsap
        .timeline({
          onComplete: () => {
            flushSync(() => {
              setShowAll(false);
              setExpanded(false);
            });
            gsap.set(faqList, {
              height: "auto",
              overflow: "visible",
              clearProps: "willChange",
            });
            isAnimatingRef.current = false;
          },
        })
        .to(extraFaqs, {
          opacity: 0,
          duration: 1,
          stagger: { each: 0.03, from: "end" },
          ease: "power2.in",
          willChange: "opacity",
        })
        .to(
          faqList,
          {
            height: endHeight,
            duration: 1,
            ease: "power3.inOut",
            willChange: "height",
          },
          0
        );
    }
  };

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="faq-title">
          <div className="hm-faq-title">
            <h2 className="font-semibold" style={{ color: data.titleColor }}>
              {data.title}
            </h2>
            <p
              className="text-18 font-normal w-[780px] website-subtitle-mt"
              style={{ color: data.descriptionColor }}
            >
              {data.description}
            </p>
          </div>

          <div className="faq-small-container container-sm">
            <div
              className={`faq-expand-wrapper mt-[60px] ${
                expanded ? "expanded" : ""
              }`}
            >
              <Accordion
                ref={faqListRef}
                defaultValue={["faq-1"]}
                className="faq-accordion-wrapper flex flex-col gap-[20px]"
              >
                {baseFaqs.map((faq, index) => (
                  <div
                    className="accordion-item-wrapper base-faq flex gap-[20px]"
                    key={faq.id ?? `base-${index}`}
                  >
                    <span className="accordion-number text-18 font-semibold flex text-[#A5B4A5] items-center justify-center w-[52px] h-[52px] bg-[#F5F8F5] rounded-[20px]">
                      {index + 1}
                    </span>

                    <AccordionItem
                      value={`faq-${index + 1}`}
                      className="faq-accordion w-[100%] bg-[#F5F8F5] rounded-[20px]"
                    >
                      <AccordionTrigger className="faq-accordion-title">
                        <h3 className="h6 font-semibold text-[black]">
                          {faq.question}
                        </h3>
                      </AccordionTrigger>

                      <AccordionContent className="faq-content pl-[40px] pb-[20px] pr-[20px]">
                        <p className="text-18 font-normal text-[black]">
                          {faq.answer}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  </div>
                ))}

                {showAll &&
                  extraFaqsData.map((faq, index) => {
                    const itemNumber = visibleCount + index + 1;
                    return (
                      <div
                        className="accordion-item-wrapper extra-faq flex gap-[20px]"
                        key={faq.id ?? `extra-${itemNumber}`}
                      >
                        <span className="accordion-number text-18 font-semibold flex text-[#A5B4A5] items-center justify-center w-[52px] h-[52px] shrink-0 bg-[#F5F8F5] rounded-[20px]">
                          {itemNumber}
                        </span>

                        <AccordionItem
                          value={`faq-${itemNumber}`}
                          className="faq-accordion w-full bg-[#F5F8F5] rounded-[20px]"
                        >
                          <AccordionTrigger className="faq-accordion-title w-full">
                            <h3 className="h6 font-semibold text-black text-left">
                              {faq.question}
                            </h3>
                          </AccordionTrigger>

                          <AccordionContent className="faq-content pl-[40px] pb-[20px] pr-[20px]">
                            <p className="text-18 font-normal text-black">
                              {faq.answer}
                            </p>
                          </AccordionContent>
                        </AccordionItem>
                      </div>
                    );
                  })}
              </Accordion>

              <div className="faq-btn-wrapper-arrow flex gap-[20px] justify-end mt-[30px]">
                {extraFaqsData.length > 0 && (
                  <button
                    type="button"
                    className="expand-faq cursor-pointer"
                    onClick={handleToggle}
                  >
                    <span className="text-18 text-normal text-[#ED0180]">
                      {expanded ? "Less" : "More"}
                    </span>
                  </button>
                )}

                <Link
                  href={data.ctaHref ?? "/Contact"}
                  title={data.ctaLabel ?? "Ask your queries"}
                  className="cyber-cta-btn cyber-white-bg group relative inline-flex h-[40px] items-center text-white transition-colors duration-200"
                >
                  <span className="relative z-10 flex gap-[5px] items-center pl-[20px] pr-[35px] text-14 tracking-[1px] website-link-text white-bg">
                    {data.ctaLabel ?? "Ask your queries"}
                  </span>
                  <span className="cyber-pink-pixels" aria-hidden="true">
                    <span className="cyber-pink-box cyber-pink-lg" />
                    <span className="cyber-pink-box cyber-pink-sm" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;