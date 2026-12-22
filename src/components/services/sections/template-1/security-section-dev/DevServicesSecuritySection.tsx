import Image from "next/image";
import { DevServicesSecuritySectionData } from "@/types/service";
import "./devservicessection.css";

interface DevServicesSecuritySectionProps {
	data: DevServicesSecuritySectionData;
}

const DevServicesSecuritySection = ({
	data,
}: DevServicesSecuritySectionProps) => {
	return (
		<section className="section" style={{ backgroundColor: data.sectionBgColor ?? "#FCFBEE" }} >
			<div className="container">
				<div className="security-dev-text-wrapper w-[768px]">
					<h2 className="font-semibold" style={{ color: data.titleColor }}>
						{data.title}
					</h2>
					<p className="text-18 font-normal mt-[20px]" style={{ color: data.descriptionColor }} >
						{data.description}
					</p>
				</div>

				<div className="security-dev-content-wrapper mt-[40px]">
					<div className="security-dev-image-wrapper w-[1200px] h-[600px] ml-auto relative flex items-center">
						<Image className="security-dev-image" src={data.imageUrl} alt={data.imageAlt} width={data.imageWidth ?? 400} height={data.imageHeight ?? 670} />

						{data.cards.slice(0, 4).map((card, index) => (
							<div key={card.id} className={`dev-security-card dev-security-card-${index + 1} w-[650px] absolute`} >
								<h3 style={{ color: card.titleColor }}>{card.title}</h3>
								<p className="text-18 font-normal mt-[15px]" style={{ color: card.textColor }} >
									{card.description}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default DevServicesSecuritySection;