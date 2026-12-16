'use client';

import Image from 'next/image'
import './servicestoolssection.css'

const ServicesToolsSection = () => {
    return (
        <section className='services-tools-section section overflow-hidden flex flex-col gap-[30px]' style={{ paddingBottom: 0 }}>
            {/* <div className="services-tools-section-row flex gap-[30px]">
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px]'></div>
            </div> */}

            <div className="services-tools-section-row flex gap-[30px]">
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/figma-logo.png" alt='figma-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/canva-logo.png" alt='canva-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/notion-logo.png" alt='notion-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
            </div>

            <div className="services-tools-section-row flex gap-[30px]">
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/adobe-logo.png" alt='adobe-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/blender-logo.png" alt='blender-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/wix-logo.png" alt='blender-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'></div>
            </div>

            <div className="services-tools-section-row flex gap-[30px] items-center">
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-title w-[800px] rounded-[20px] text-center ml-[35px] mr-[35px]'>
                    <h2 className='font-semibold'>Tools We Design With</h2>
                    <p className='text-18 font-normal mt-[20px]'>We use industry-standard tools that your team can open and edit, so your design files stay usable without us. These are the tools we use most often.</p>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA] opacity-[50%]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
            </div>

            <div className="services-tools-section-row flex gap-[30px]">
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/invision-logo.png" alt='invision-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA] opacity-[50%]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/sketch-logo.png" alt='sketch-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
            </div>

            <div className="services-tools-section-row flex gap-[30px]">
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/framer-logo.png" alt='framer-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA] opacity-[50%]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/miro-logo.png" alt='miro-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'>
                    <Image src="/services-detail/corel-logo.png" alt='corel-logo' width={150} height={150}></Image>
                </div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='services-tools-logo-card w-[150px] h-[150px] rounded-[20px]'></div>
            </div>

            {/* <div className="services-tools-section-row flex gap-[30px]">
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px] bg-[#F8F8FA]'></div>
                <div className='w-[150px] h-[150px] rounded-[20px]'></div>
            </div> */}
        </section>
    )
}

export default ServicesToolsSection