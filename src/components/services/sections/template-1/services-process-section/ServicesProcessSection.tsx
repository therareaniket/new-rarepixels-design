"use client";

import { ServicesProcessSectionData } from "@/types/service";
import "./servicesprocesssection.css";

interface ServicesProcessProps {
  data: ServicesProcessSectionData;
}

const ServicesProcessSection = ({ data }: ServicesProcessProps) => {
  const cards = data.cards;

  return (
    <section>
      <div className="container">
        <div className="services-process-title-text w-[1118px] text-center m-auto">
          <h2 className="font-semibold" style={{ color: data.titleColor }}>
            {data.title}
          </h2>
          <p
            className="text-18 font-normal mt-[20px]"
            style={{ color: data.textColor }}
          >
            {data.description}
          </p>
        </div>

        <div className="services-process-card-wrapper w-[100%] flex flex-col items-center mt-[60px] h-[800px] relative">
          {cards.map((card, index) => {
            const isFirst = index === 0;
            const bgColor = isFirst
              ? card.activeBgColor
              : card.bgColor;
            const titleColor = isFirst
              ? card.activeTitleColor
              : card.titleColor;
            const textColor = isFirst
              ? card.activeTextColor
              : card.textColor;

            return (
              <div
                key={card.id || index}
                className={`services-process-card services-process-card-${index + 1} services-process-active w-[1000px] h-[250px] rounded-[20px] py-[30px] px-[92px] flex gap-[20px]`}
                style={bgColor ? { backgroundColor: bgColor } : undefined}
              >
                <span
                  className="services-process-number h3 font-semibold"
                  style={{ color: textColor }}
                >
                  {card.numberText}
                </span>

                <div className="services-process-card-text">
                  <h3 style={{ color: titleColor }}>{card.title}</h3>
                  <p
                    className="h6 font-medium mt-[12px]"
                    style={{ color: textColor }}
                  >
                    {card.description1}
                  </p>
                  <p
                    className="text-18 font-normal mt-[30px]"
                    style={{ color: textColor }}
                  >
                    {card.description2}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesProcessSection;