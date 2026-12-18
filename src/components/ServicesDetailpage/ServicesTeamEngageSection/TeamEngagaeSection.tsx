'use client';

import Image from 'next/image';
import './teamsengagesection.css';

const engagementRows = [
	{
		model: 'Fixed-Scope Project',
		bestFor: 'Clear, defined scope such as a redesign or an audit',
		costCertainty: 'High: price agreed up front',
		flexibility: 'Lower: changes follow a change request',
	},
	{
		model: 'Phased Delivery',
		bestFor: 'New products and large redesigns',
		costCertainty: 'Medium: priced one phase at a time',
		flexibility: 'High: the plan adjusts as research findings arrive',
	},
	{
		model: 'Dedicated Design Team',
		bestFor: 'Ongoing product design and support',
		costCertainty: 'Predictable monthly cost',
		flexibility: 'High: priorities can change each month',
	},
];

const TeamEngagaeSection = () => {
	return (
		<section className="section bg-[#01030D] overflow-hidden">
			<div className="container">
				<div className="services-teams-engage-title text-center w-[1084px] max-w-full m-auto">
					<h2 className="font-semibold text-white">Three Ways to Engage Our UI/UX Team</h2>
					<p className="text-18 font-normal text-white mt-[20px]">
						Every UI/UX project is scoped in writing before design starts. Most fit one of three models, and we recommend the one that matches your stage, your budget, and how clearly the problem is defined.
					</p>
				</div>

				<div className="services-teams-engaged-box-wrapper mt-[60px] w-[1540px]">
					<div className="services-teams-engage-box-content flex items-center justify-center relative">
						<Image className="teams-enagement-box-image" src="/services-detail/services-team-engage/services-teams-enagage-box-2.png" alt="" width={740} height={740} />

						<div className="services-teams-arrow-pointers">
							<Image
								className="teams-pointers-arrow-1 absolute top-[194px] left-[144px]"
								src="/services-detail/services-team-engage/services-engage-to-left-arrow.svg"
								alt=""
								width={328}
								height={68}
							/>
							<Image
								className="teams-pointers-arrow-2 absolute top-[188px] right-[142px]"
								src="/services-detail/services-team-engage/services-engage-to-right-arrow.svg"
								alt=""
								width={328}
								height={68}
							/>
							<Image
								className="teams-pointers-arrow-3 absolute bottom-[78px] right-[545px]"
								src="/services-detail/services-team-engage/services-engage-bot-right-arrow.svg"
								alt=""
								width={328}
								height={68}
							/>
						</div>

						<div className="services-teams-text-title">
							<h3 className="teams-pointers-title-1 font-semibold w-[216px] text-white absolute top-[156px] left-[494px] text-center">
								Fixed-Scope Project
							</h3>
							<h3 className="teams-pointers-title-2 font-semibold w-[216px] text-white absolute top-[206px] right-[492px] text-center">
								Phased Delivery
							</h3>
							<h3 className="teams-pointers-title-3 font-semibold w-[216px] text-white absolute bottom-[156px] left-[556px] text-center">
								Dedicated Design Team
							</h3>
						</div>

						<div className="services-teams-text-paragraphs">
							<p className="font-normal text-18 w-[340px] text-white absolute top-[274px] left-[3px]">
								Best when the scope is clear. You agree the screens or pages, the deliverables, a fixed price, and milestones before work starts, so the cost and timeline are known up front. Anything outside the agreed scope is handled through a written change request.
							</p>
							<p className="font-normal text-18 w-[340px] text-white absolute top-[14px] right-[2px]">
								Best when the direction is still open. We begin with research and strategy, then design in stages, such as core flows first, then the full interface and design system. You commit one phase at a time and can adjust the plan as the findings come in. This suits new products, large redesigns.
							</p>
							<p className="font-normal text-18 w-[340px] text-white absolute bottom-0 right-[185px]">
								Best for continuing design work. A lead designer and the team work with you each month on new features, design system upkeep, usability testing, and design support during development sprints. This suits live products and teams that need extra design capacity.
							</p>
						</div>
					</div>
				</div>

				<div className="services-teams-enagement-model-table w-[1208px] max-w-full mt-[80px] mx-auto">
					<table className="w-full">
						<thead>
							<tr>
								<th className="h3 font-semibold text-white bg-[#ED0180] p-[30px] rounded-l-[20px]">
									Engage Model
								</th>
								<th className="h3 font-semibold text-white bg-[#19171A] p-[30px]">
									Best for
								</th>
								<th className="h3 font-semibold text-white bg-[#19171A] p-[30px]">
									Cost Certainty
								</th>
								<th className="h3 font-semibold text-white bg-[#19171A] p-[30px] rounded-r-[20px]">
									Flexibility
								</th>
							</tr>
						</thead>
						<tbody>
							{engagementRows.map((row) => (
								<tr key={row.model}>
									<td className="h5 font-semibold text-white px-[30px] rounded-l-[20px]">
										{row.model}
									</td>
									<td className="text-18 font-normal text-white px-[30px]">
										{row.bestFor}
									</td>
									<td className="text-18 font-normal text-white px-[30px]">
										{row.costCertainty}
									</td>
									<td className="text-18 font-normal text-white px-[30px] rounded-r-[20px]">
										{row.flexibility}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				<div className="services-teams-engage-btm-text">
					<p className="text-18 font-semibold text-white w-[800px] max-w-full text-center m-auto mt-[60px]">
						Not sure which fits? Many clients start with a UX audit or a research sprint, then choose a model once the scope is clear.
					</p>
				</div>
			</div>
		</section>
	);
};

export default TeamEngagaeSection;