"use client";

import './servicesforsection.css'

const ServicesForSection = () => {
    return (
        <section className='services-for-section section bg-[#FFFFFF]'>
            <div className="container">
                <div className="services-for-section-text w-[820px]">
                    <h2 className='font-semibold'>Who We Build UI/UX Work For</h2>
                    <p className='text-18 font-normal mt-[20px]'>Not every business needs the same digital experience. Whether you&apos;re starting something new, fixing what&apos;s not working or preparing to grow, we design around where you are and what you need next.</p>
                </div>

                <div className="services-for-card-wrapper services-for-card-wrapper-desktop h-[430px] mt-[60px] flex justify-between items-end">
                    <div className="services-for-card services-for-card-1 w-[340px] h-[340px] rounded-[20px] bg-[#E7F3FF] p-[30px]">
                        <h3 className='h4 font-semibold'>Launching a New Product</h3>
                        <p className='text-18 font-normal mt-[20px]'>Have an idea ready to take shape? We help turn early concepts into well-planned digital products, building the right foundation through research, strategy and thoughtful design. </p>
                    </div>

                    <div className="services-for-card services-for-card-2 w-[370px] h-[370px] rounded-[20px] bg-[#D3E9FF] p-[30px]">
                        <h3 className='h4 font-semibold'> Underperforming Product</h3>
                        {/* <h3 className='h4 font-semibold'>Businesses With an Underperforming Product</h3> */}
                        <p className='text-18 font-normal mt-[20px]'>Getting visitors but not enough action? If users are dropping off, struggling to navigate or missing important features, we help identify what&apos;s going wrong and make the experience work better. </p>
                    </div>

                    <div className="services-for-card services-for-card-3 w-[400px] h-[400px] rounded-[20px] bg-[#B0D6FF] p-[30px]">
                        <h3 className='h4 font-semibold'>Scale-ups and Product Teams</h3>
                        <p className='text-18 font-normal mt-[20px]'>Growing faster than your product can keep up? We help bring structure to evolving products through scalable design systems, consistent experiences and design support that grows with your team. </p>
                    </div>

                    <div className="services-for-card services-for-card-4 w-[430px] h-[430px] rounded-[20px] bg-[#81B9FF] p-[30px]">
                        <h3 className='h4 font-semibold'>Rebuilding or Migrations Website</h3>
                        <p className='text-18 font-normal mt-[20px]'>Outgrown your current digital experience? Whether you&apos;re redesigning, migrating platforms or rethinking your product, we help make the transition smoother without losing sight of what already works. </p>
                    </div>
                </div>
            </div>
                <div className="services-for-card-number-wrapper h-[45px] relative mt-[30px]">
                    <div className=''>
                    <span className='services-for-line absolute w-[100%] h-[2px] bg-[#ACB1C5]'></span>


                    <div className="container relative">
                        <span className='absolute services-for-number services-for-number-1 px-[30px] py-[8px] text-18 font-semibold bg-[#040E36] text-[#fff]'>1</span>
                        <span className='absolute services-for-number services-for-number-2 px-[30px] py-[8px] text-18 font-semibold bg-[#fff] text-[#061651] border border-[#ACB1C5]'>2</span>
                        <span className='absolute services-for-number services-for-number-3 px-[30px] py-[8px] text-18 font-semibold bg-[#fff] text-[#061651] border border-[#ACB1C5]'>3</span>
                        <span className='absolute services-for-number services-for-number-4 px-[30px] py-[8px] text-18 font-semibold bg-[#fff] text-[#061651] border border-[#ACB1C5]'>4</span>
                    </div>
                    </div>
                </div>
        </section>
    )
}

export default ServicesForSection