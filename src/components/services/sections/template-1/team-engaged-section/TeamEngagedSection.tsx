'use client';

import Image from 'next/image';
import './teamengagedsection.css';
import { ServicesTeamEngagesSectionData } from '@/types/service';

interface TeamEngagedProps {
  data: ServicesTeamEngagesSectionData;
}

const TeamEngageSection = ({ data }: TeamEngagedProps) => {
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
    <section className="section bg-[#01030D] overflow-hidden">
      <div className="container">
        <div className="services-teams-engage-title text-center w-[1084px] max-w-full m-auto">
          <h2 className="font-semibold text-white">{data.title}</h2>
          <p className="text-18 font-normal text-white mt-[20px]">
            {data.description}
          </p>
        </div>

        <div className="services-teams-engaged-box-wrapper mt-[60px] w-[1540px]">
          <div className="services-teams-engage-box-content flex items-center justify-center relative">
            <Image
              className="teams-enagement-box-image"
              src="/services-detail/services-team-engage/services-teams-enagage-box-2.png"
              alt=""
              width={740}
              height={740}
            />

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
                {data.card1Title}
              </h3>
              <h3 className="teams-pointers-title-2 font-semibold w-[216px] text-white absolute top-[206px] right-[492px] text-center">
                {data.card2Title}
              </h3>
              <h3 className="teams-pointers-title-3 font-semibold w-[216px] text-white absolute bottom-[156px] left-[556px] text-center">
                {data.card3Title}
              </h3>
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

        <div className="services-teams-enagement-model-table w-[1208px] max-w-full mt-[80px] mx-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="h3 font-semibold text-white bg-[#ED0180] p-[30px] rounded-l-[20px]">
                  {data.tableTitle1}
                </th>
                <th className="h3 font-semibold text-white bg-[#19171A] p-[30px]">
                  {data.tableTitle2}
                </th>
                <th className="h3 font-semibold text-white bg-[#19171A] p-[30px]">
                  {data.tableTitle3}
                </th>
                <th className="h3 font-semibold text-white bg-[#19171A] p-[30px] rounded-r-[20px]">
                  {data.tableTitle4}
                </th>
              </tr>
            </thead>
            <tbody>
              {engagementRows.map((row) => (
                <tr key={row.id}>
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
            {data.bottomNote ??
              'Not sure which fits? Many clients start with a UX audit or a research sprint, then choose a model once the scope is clear.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamEngageSection;