"use client";

import { ServicesBuildForData } from '@/types/service';
import './servicesbuildforsection.css'

interface ServicesBuildForProps {
    data: ServicesBuildForData;
}

const ServicesBuildForSection = ({ data }: ServicesBuildForProps) => {
    const [c1, c2, c3, c4] = data.cards;

    return (
        <section className='services-for-section section bg-[#FFFFFF]'>
            <div className="container">
                <div className="services-for-section-text w-[820px]">
                    <h2 className='font-semibold' style={{ color: data.titleColor }}>{data.title}</h2>
                    <p className='text-18 font-normal mt-[20px]' style={{ color: data.descriptionColor }}>{data.description}</p>
                </div>

                <div className="services-for-card-wrapper services-for-card-wrapper-desktop h-[430px] mt-[60px] flex items-end gap-[20px]">
                    <div className="services-for-card services-for-card-1 w-[340px] h-[340px] rounded-[20px] p-[30px]" style={{ backgroundColor: c1.bgColor }}>
                        <h3 className='h4 font-semibold' style={{ color: c1.titleColor }}>{c1.title}</h3>
                        <p className='text-18 font-normal mt-[20px]' style={{ color: c1.textColor }}>{c1.description}</p>
                    </div>

                    <div className="services-for-card services-for-card-2 w-[370px] h-[370px] rounded-[20px] p-[30px]" style={{ backgroundColor: c2.bgColor }}>
                        <h3 className='h4 font-semibold' style={{ color: c2.titleColor }}>{c2.title}</h3>
                        {/* <h3 className='h4 font-semibold'>Businesses With an Underperforming Product</h3> */}
                        <p className='text-18 font-normal mt-[20px]' style={{ color: c2.textColor }}>{c2.description}</p>
                    </div>

                    <div className="services-for-card services-for-card-3 w-[400px] h-[400px] rounded-[20px] p-[30px]" style={{ backgroundColor: c3.bgColor }}>
                        <h3 className='h4 font-semibold' style={{ color: c3.titleColor }}>{c3.title}</h3>
                        <p className='text-18 font-normal mt-[20px]' style={{ color: c3.textColor }}>{c3.description}</p>
                    </div>

                    <div className="services-for-card services-for-card-4 w-[430px] h-[430px] rounded-[20px] p-[30px]" style={{ backgroundColor: c4.bgColor }}>
                        <h3 className='h4 font-semibold' style={{ color: c4.titleColor }}>{c4.title}</h3>
                        <p className='text-18 font-normal mt-[20px]' style={{ color: c4.textColor }}>{c4.description} </p>
                    </div>
                </div>
            </div>

            <div className="services-for-card-number-wrapper h-[45px] relative mt-[30px]">
                <div className=''>
                    <span className='services-for-line absolute w-[100%] h-[2px]' style={{ backgroundColor: data.lineHeightBgColor }}></span>


                    <div className="container relative">
                        <span className='absolute services-for-number services-for-number-1 px-[30px] py-[8px] text-18 font-semibold' style={{ backgroundColor: data.activeBtnBgColor, color: data.activeBtnTextColor, borderColor: data.btnBorderColor }}>1</span>
                        <span className='absolute services-for-number services-for-number-2 px-[30px] py-[8px] text-18 font-semibold border' style={{ backgroundColor: data.btnBgColor, color: data.btnTextColor, borderColor: data.btnBorderColor }}>2</span>
                        <span className='absolute services-for-number services-for-number-3 px-[30px] py-[8px] text-18 font-semibold border' style={{ backgroundColor: data.btnBgColor, color: data.btnTextColor, borderColor: data.btnBorderColor }}>3</span>
                        <span className='absolute services-for-number services-for-number-4 px-[30px] py-[8px] text-18 font-semibold border' style={{ backgroundColor: data.btnBgColor, color: data.btnTextColor, borderColor: data.btnBorderColor }}>4</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ServicesBuildForSection