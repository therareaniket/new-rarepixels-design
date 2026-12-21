"use client";

import './interfacedesign.css'

const InterfaceDesign = () => {
    return (
        <section>
            <div className="container">
                <div className='section' style={{ paddingBottom: '0' }}>
                    <div className="interface-design-text flex items-start justify-between">
                        <h2 className="font-bold w-[465px]">Experiences That Just Make Sense </h2>

                        <p className="text-18 w-[830px] flex flex-col gap-[18px]">
                            <span className="font-normal">Good UI/UX starts with understanding people, not choosing colours or arranging screens. We study how your users think, what they expect and where they struggle, then turn those insights into digital experiences that work for both your audience and your business.</span>
                            <span className="font-normal">Because an interface shouldn&apos;t just look impressive in a presentation. It should feel effortless in everyday use. From navigation and interactions to the smallest design details, we make every decision count, creating experiences people can understand, enjoy and keep coming back to.</span>
                        </p>
                    </div>
                </div>

                <div className='section'>
                    <div className="what-uiux-covers-text flex items-start justify-between">
                        <h2 className="font-bold w-[643px]">What Makes People Stay, Explore and Come Back?</h2>

                        <p className="text-18 w-[830px] flex flex-col gap-[18px]">
                            <span className="font-normal">A digital product is more than what people see on the screen. It&apos;s how easily they find information, move between pages, complete tasks and get things done. UI shapes the visual experience, while UX makes sure everything works the way people expect.</span>

                            <span className="font-normal">When both come together, using your website or product feels natural. People find what they need, take action without confusion and enjoy the experience along the way. When they don&apos;t, even the best-looking design can leave users frustrated and ready to move on.</span>

                            <span className="font-semibold">At RarePixels, we bring research, strategy and visual design together from the start. We don&apos;t treat UI and UX as separate tasks. We make sure every decision has a purpose, every interaction feels right and the final experience works for both your users and your business.</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default InterfaceDesign