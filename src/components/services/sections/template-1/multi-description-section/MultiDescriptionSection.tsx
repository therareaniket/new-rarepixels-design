"use client";

import { MultiDescriptionData } from '@/types/service';
import './multidescriptionsection.css';

interface MultiDescriptionProps {
    data: MultiDescriptionData;
}

const MultiDescriptionSection = ({ data }: MultiDescriptionProps) => {
    return (
        <section className='relative service-multidescription'>
            <div className="container">
                <div className='section' style={{ paddingBottom: '0' }}>
                    <div className="interface-design-text flex items-start justify-between">
                        <h2 className="font-bold w-[465px]">{data.section1Title}</h2>

                        <p className="text-18 w-[830px] flex flex-col gap-[18px]">
                            <span className="font-normal">{data.section1Description1}</span>
                            <span className="font-normal">{data.section1Description2}</span>
                        </p>
                    </div>
                </div>

                <div className='section'>
                    <div className="what-uiux-covers-text flex items-start justify-between">
                        <h2 className="font-bold w-[643px]">{data.section2Title}</h2>

                        <p className="text-18 w-[830px] flex flex-col gap-[18px]">
                            <span className="font-normal">{data.section2Description1}</span>

                            <span className="font-normal">{data.section2Description2}</span>

                            <span className="font-semibold">{data.section2Description3}</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="journey-marker marker-desc" aria-hidden="true" />
        </section>
    )
}

export default MultiDescriptionSection