"use client";

import Image from "next/image";
import {
  ServicesToolsSectionData,
  ServicesToolsRow,
  ServicesToolSlot,
} from "@/types/service";
import "./servicestoolssection.css";

interface ServicesToolsSectionProps {
  data: ServicesToolsSectionData;
}

const renderSlot = (slot: ServicesToolSlot, defaultBgColor: string) => {
  const isEmptyOrFaded = slot.kind === "empty" || slot.kind === "faded";

  return (
    <div
      key={slot.id}
      className="services-tools-logo-card rounded-[20px] flex items-center justify-center"
      style={{
        backgroundColor: isEmptyOrFaded
          ? slot.bgColor ?? defaultBgColor
          : undefined,
        opacity: slot.kind === "faded" ? slot.opacity ?? 0.5 : undefined,
      }}
    >
      {slot.kind === "logo" && slot.imageUrl && (
        <Image
          src={slot.imageUrl}
          alt={slot.altText ?? ""}
          width={slot.width ?? 90}
          height={slot.height ?? 90}
        />
      )}
    </div>
  );
};

const renderRow = (row: ServicesToolsRow, data: ServicesToolsSectionData) => {
  const defaultBgColor = data.defaultCardBgColor ?? "#F8F8FA";
  const includeTitle = Boolean(row.isCenterRow);
  const half = Math.floor(row.slots.length / 2);
  const leftSlots = includeTitle ? row.slots.slice(0, half) : row.slots;
  const rightSlots = includeTitle ? row.slots.slice(half) : [];

  return (
    <div
      key={row.id}
      className={`services-tools-section-row flex ${
        includeTitle ? "services-tools-section-row--center items-center" : ""
      }`}
    >
      {leftSlots.map((slot) => renderSlot(slot, defaultBgColor))}

      {includeTitle && (
        <div className="services-tools-title text-center">
          <h2 className="font-semibold" style={{ color: data.titleColor }}>
            {data.title}
          </h2>
          <p
            className="text-18 font-normal mt-[20px]"
            style={{ color: data.descriptionColor }}
          >
            {data.description}
          </p>
        </div>
      )}

      {rightSlots.map((slot) => renderSlot(slot, defaultBgColor))}
    </div>
  );
};

const ServicesToolsSection = ({ data }: ServicesToolsSectionProps) => {
  return (
    <section className="services-tools-section section overflow-hidden">
      <div className="services-tools-card-wrapper services-tools-card-wrapper-desktop flex flex-col relative gap-[20px]">
        {data.desktopRows.map((row) => renderRow(row, data))}
      </div>

      <div className="services-tools-card-wrapper services-tools-card-wrapper-tablet hidden flex-col relative">
        {data.tabletRows.map((row) => renderRow(row, data))}
      </div>
    </section>
  );
};

export default ServicesToolsSection;