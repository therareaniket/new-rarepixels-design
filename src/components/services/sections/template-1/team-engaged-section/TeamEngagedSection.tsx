'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import './teamengagedsection.css';
import { ServicesTeamEngagesSectionData } from '@/types/service';

interface TeamEngagedProps {
	data: ServicesTeamEngagesSectionData;
}

const TeamEngageSection = ({ data }: TeamEngagedProps) => {
	const boxSectionRef = useRef<HTMLDivElement>(null);
	const [inView, setInView] = useState(false);
	const [activeTab, setActiveTab] = useState(0);

	useEffect(() => {
		const el = boxSectionRef.current;
		if (!el) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setInView(true);
					observer.unobserve(el);
				}
			},
			{ threshold: 0.25 }
		);

		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	const engagementRows = [
		{
			id: 'row-1',
			model: data.tableRow1Title1,
			bestFor: data.tableRow1Description1,
			costCertainty: data.tableRow1Description2,
			flexibility: data.tableRow1Description3,
		},
		{
			id: 'row-2',
			model: data.tableRow2Title1,
			bestFor: data.tableRow2Description1,
			costCertainty: data.tableRow2Description2,
			flexibility: data.tableRow2Description3,
		},
		{
			id: 'row-3',
			model: data.tableRow3Title1,
			bestFor: data.tableRow3Description1,
			costCertainty: data.tableRow3Description2,
			flexibility: data.tableRow3Description3,
		},
	];

	return (
		<section className="section bg-[#01030D] overflow-hidden relative service-team-model-section">
			<div className="journey-marker marker-model" aria-hidden="true" />
			<div className="container">
				<div className="services-teams-engage-title text-center w-[1084px] max-w-full m-auto">
					<h2 className="font-semibold text-white">{data.title}</h2>
					<p className="text-18 font-normal text-white mt-[20px]">
						{data.description}
					</p>
				</div>

				<div ref={boxSectionRef} className={`services-teams-engaged-box-wrapper mt-[60px] w-[1540px] ${inView ? 'is-visible' : ''}`} >
					<div className="services-teams-engage-box-content flex items-center justify-center relative h-[740px]">
						<div className="services-teams-boxes-wrapper w-[740px] h-[740px] relative">
							<div className="serivces-teams-box-1 serivces-teams-box w-[400px] h-[400px] rounded-[20px] border border-[#ed0180] flex items-center justify-center p-4">
								<h3 className="teams-pointers-title-1 font-semibold w-[216px] text-white text-center">
									{data.card1Title}
								</h3>
							</div>

							<div className="serivces-teams-box-2 serivces-teams-box w-[400px] h-[400px] rounded-[20px] border border-[#ed0180] absolute right-[0] top-[50px] flex items-center justify-center p-4">
								<h3 className="teams-pointers-title-2 font-semibold w-[216px] text-white text-center">
									{data.card2Title}
								</h3>
							</div>

							<div className="serivces-teams-box-3 serivces-teams-box w-[400px] h-[400px] rounded-[20px] border border-[#ed0180] absolute left-[64px] bottom-[0] flex items-center justify-center p-4">
								<h3 className="teams-pointers-title-3 font-semibold w-[216px] text-white text-center">
									{data.card3Title}
								</h3>
							</div>
						</div>

						<div className="services-teams-arrow-pointers">
							<Image className="teams-pointers-arrow-1 absolute top-[194px] left-[144px]" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/services-detailed/services-team-engage/services-engage-to-left-arrow.svg" alt="" width={328} height={68} />
							<Image className="teams-pointers-arrow-2 absolute top-[188px] right-[142px]" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/services-detailed/services-team-engage/services-engage-to-right-arrow.svg" alt="" width={328} height={68} />
							<Image className="teams-pointers-arrow-3 absolute bottom-[78px] right-[545px]" src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/services-detailed/services-team-engage/services-engage-bot-right-arrow.svg" alt="" width={328} height={68} />
						</div>

						<div className="services-teams-text-paragraphs">
							<p className="font-normal text-18 w-[340px] text-white absolute top-[274px] left-[3px]">
								{data.card1Description}
							</p>
							<p className="font-normal text-18 w-[340px] text-white absolute top-[14px] right-[2px]">
								{data.card2Description}
							</p>
							<p className="font-normal text-18 w-[340px] text-white absolute bottom-0 right-[185px]">
								{data.card3Description}
							</p>
						</div>
					</div>
				</div>

				<div className={`services-teams-enagement-model-table max-w-full w-[1100px] mt-[80px] mx-auto relative z-[10] ${inView ? 'is-visible' : ''}`}>
					<h3 className='text-[white] hidden engagement-model-tablet-title'>Engagement model</h3>

					{/* Clickable Tabs (shown at 991px and below) */}
					<div className="engagement-mobile-tabs" role="tablist">
						{engagementRows.map((row, index) => (
							<button
								key={row.id}
								type="button"
								role="tab"
								aria-selected={activeTab === index}
								onClick={() => setActiveTab(index)}
								className={`engagement-tab-btn ${activeTab === index ? 'is-active' : ''}`}
							>
								{row.model}
							</button>
						))}
					</div>

					<table className="w-full">
						<thead className="engagement-table-heading overflow-hidden">
							<tr>
								<th className="h6 font-medium text-white border border-[#ED0180] py-[15px] px-[30px] rounded-bl-[20px]">
									{data.tableTitle1}
								</th>
								<th className="h6 font-medium text-white bg-[#19171A] py-[15px] px-[30px]">
									{data.tableTitle2}
								</th>
								<th className="h6 font-medium text-white bg-[#19171A] py-[15px] px-[30px]">
									{data.tableTitle3}
								</th>
								<th className="h6 font-medium text-white bg-[#19171A] py-[15px] px-[30px]">
									{data.tableTitle4}
								</th>
							</tr>
						</thead>
						<tbody>
							{engagementRows.map((row, index) => (
								<tr key={row.id} className={activeTab === index ? 'is-active' : ''} >
									<td className="model-card-title h6 font-medium text-white px-[30px]"> {row.model} </td>
									<td data-label={data.tableTitle2} className="text-18 font-normal text-white px-[30px]" > {row.bestFor} </td>
									<td data-label={data.tableTitle3} className="text-18 font-normal text-white px-[30px]" > {row.costCertainty} </td>
									<td data-label={data.tableTitle4} className="text-18 font-normal text-white px-[30px]" > {row.flexibility} </td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				<div className={`services-teams-engage-btm-text relative z-[10] ${inView ? 'is-visible' : ''}`}>
					<p className="text-18 font-semibold text-white w-[800px] max-w-full text-center m-auto mt-[60px]">
						{data.bottomNote ?? 'Not sure which fits? Many clients start with a UX audit or a research sprint, then choose a model once the scope is clear.'}
					</p>
				</div>
			</div>
		</section>
	);
};

export default TeamEngageSection;