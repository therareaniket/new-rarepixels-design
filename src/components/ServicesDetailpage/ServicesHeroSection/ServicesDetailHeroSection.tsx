"use client";

import Image from 'next/image';
import './servicesdetailhero.css'

const ServicesDetailHeroSection = () => {
	return (
		<section id='first-section' className='services-detail-hero-wrapper h-[700px] mt-[68px] relative '>
			<div className="container">
				<div className="servies-detail-hero-title w-[1160] text-center m-auto pt-[80px]">
					<h1 className='font-black text-90'>Interfaces That Feel Right. Experiences That Work.</h1>
				</div>

				<div className="services-detailsub-paragraph services-detailsub-paragraph-for-tablet w-[416px] hidden bg-[red]">
					<p className='text-18'>Experience strategy, interface design, interaction design, design systems, and product design, covering the disciplines needed to build digital products people choose to use.</p>
				</div>

				<div className="services-detail-element-art-board w-[536px] h-[536px] m-auto relative z-[5]">
					<Image src="/services-detail/ui-ux-svg.svg" alt='' width={536} height={355}></Image>
				</div>

				<div className="services-detailsub-paragraph services-detailsub-paragraph-for-desktop w-[416px] absolute right-[160] bottom-[188] bg-[red]">
					<p className='text-18'>Experience strategy, interface design, interaction design, design systems, and product design, covering the disciplines needed to build digital products people choose to use.</p>
				</div>

				<div className='services-detail-heromasktext absolute z-[0] bottom-[29px] whitespace-nowrap'>
					<span className='font-[900] text-[#E7F3FF]'>UX/UI Design</span>
				</div>
			</div>
		</section>
	)
}

export default ServicesDetailHeroSection