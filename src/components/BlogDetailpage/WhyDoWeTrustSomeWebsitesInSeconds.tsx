"use client"

import Image from "next/image"
import SocialShareIcons from "./SocialShareIcons/SocialShareIcons"
import Link from "next/link"
import RelatedBlogPopup from "./RelatedBlofPopup/RelatedBlogPopup"

const WhyDoWeTrustSomeWebsitesInSeconds = () => {
    return (
        <section id='blog-detail-section'>
            <div className="blog-detail-hero w-[100%] py-[80px] mt-[68px] bg-[#040E36] flex items-center justify-center flex-col">
                <div className="blog-container-sm">
                    <div className="blog-detail-hero-text  ">
                        <h1 className="text-[white] mb-[40px]">Why Do We Trust Some Websites Within 5 Seconds?</h1>

                        <div className="blog-detail-cover-image w-[100%] h-[562] bg-[black]">
                            {/* <Image className='w-[100%] h-[100%] object-cover' src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/insights-image-set/why-even-the-best-designs-fail-and-what-that-teaches-us-about-the-creative-mindset.webp" alt="blog-detail-image" width={1000} height={562}></Image> */}
                        </div>

                        <div className="blod-detail-type blog-detail-type-desktop flex items-center justify-between mt-[40px]">
                            <div className="blog-detail-author-wrapper flex items-center gap-[22px]">
                                <div className="blog-detail-author-img  bg-[#D9D9D9] rounded-full">
                                    <Image className='w-[100%] h-[100%] object-cover' src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/articles-image-set/bina-patel-author.webp" alt="blog-detail-image" width={100} height={100}></Image>
                                </div>

                                <p className="text-18 text-[white] flex flex-col">
                                    <span className="font-normal" >Written by</span>
                                    <span className="font-semibold">Bina Yogesh</span>
                                </p>
                            </div>

                            <div className="blod-detailcategories-wrapper flex items-center gap-[50px]">
                                <div className="blog-post-date text-18 text-[white]">
                                    <p className="font-normal">Date</p>
                                    <p className="font-semibold">5th Feb 2026</p>
                                </div>

                                <div className="blog-post-cate text-18 text-[white]">
                                    <p className="font-normal">Category</p>
                                    <p className="font-semibold">UX/UI Design</p>
                                </div>

                                <div className="blog-post-read text-18 text-[white]">
                                    <p className="font-normal">Reading Time</p>
                                    <p className="font-semibold">8 Min</p>
                                </div>
                            </div>
                        </div>

                        <div className="blod-detail-type blog-detail-type-tablet hidden flex items-center justify-between mt-[40px]">
                            <div className="blog-detail-author-wrapper flex items-center gap-[22px]">
                                <div className="blog-detail-author-img  bg-[#D9D9D9] rounded-full">
                                    <Image className='w-[100%] h-[100%] object-cover' src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/articles-image-set/bina-patel-author.webp" alt="blog-detail-image" width={100} height={100}></Image>
                                </div>

                                <p className="text-18 text-[white] flex flex-col">
                                    <span className="font-normal" >Written by</span>
                                    <span className="font-semibold">Bina Yogesh</span>
                                </p>
                            </div>

                            <div className="blog-post-date text-18 text-[white]">
                                <p className="font-normal">Date</p>
                                <p className="font-semibold">5th Feb 2026</p>
                            </div>

                            <div className="blog-post-cate text-18 text-[white]">
                                <p className="font-normal">Category</p>
                                <p className="font-semibold">UX/UI Design</p>
                            </div>

                            <div className="blog-post-read text-18 text-[white]">
                                <p className="font-normal">Reading Time</p>
                                <p className="font-semibold">8 Min</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

                <div className="section bg-[#FBF8F5] relative">
                    <div className="blog-detail-content-wrapper blog-container-sm">
                        {/* <div className="blog-detail-cover-image blog-detail-cover-image-for-desktop w-[100%] h-[562] bg-[black]">
                            <Image className='w-[100%] h-[100%] object-cover' src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/insights-image-set/choosing-a-ui-ux-design-company-in-2025.webp" alt="blog-detail-image" width={1000} height={562}></Image>
                        </div> */}

                        <div className="blog-detail-reading-layout">
                            <SocialShareIcons currentBlogHref="/Blog/choosing-ui-ux-design-company-in-2025" />

                            <article className="blog-detail-content-text pt-[80px]">
                                <h2 className="h3 mb-[20px] mt-[40px] font-semibold"  style={{ marginTop: '0' }}>Why Do We Trust Some Websites Within 5 Seconds but Doubt Others Instantly?</h2>

                                <p className="font-normal text-20 mt-[20px]">Imagine visiting two websites for the same service.</p>

                                <p className="font-normal text-20 mt-[20px]">The first one loads quickly. Its message is clear, the layout feels organised, and you immediately understand what the business offers. You know where to look, what to explore and how to get in touch.</p>

                                <p className="font-normal text-20 mt-[20px]">The second website takes longer to load. Its homepage is crowded with information, the navigation feels confusing, and you struggle to understand what makes the business different.</p>

                                <p className="font-normal text-20 mt-[20px]">You haven&apos;t spoken to either company. You haven&apos;t compared their prices or evaluated their services. Yet, you already feel more comfortable with one than the other.</p>

                                <p className="font-normal text-20 mt-[20px]">Why?</p>

                                <p className="font-normal text-20 mt-[20px]">Because <span className="font-semibold">trust begins before a customer makes contact.</span></p>

                                <p className="font-normal text-20 mt-[20px]">When someone visits a website, they start forming an impression almost immediately. They notice the visual presentation, how quickly the page responds, whether the information makes sense and whether the business appears credible.</p>

                                <p className="font-normal text-20 mt-[20px]">These observations may happen subconsciously, but their impact on customer decisions can be significant.</p>

                                <p className="font-normal text-20 mt-[20px]">For businesses investing in their digital presence, this creates an important challenge: your website needs to do more than communicate what you sell. It needs to make people feel confident about choosing you.</p>

                                <p className="font-normal text-20 mt-[20px]">Let&apos;s understand what makes some websites feel trustworthy and why others create doubt within seconds.</p>

                                <p className="font-semibold text-20 mt-[20px]">C. Customization & Flexibility</p>

                                <p className="font-normal text-20 mt-[20px]">Stay away from agencies that rely on one-size-fits-all solutions. Your brand deserves a unique approach that aligns with your goals.</p>

                                <p className="font-semibold text-20 mt-[20px]">D. Easy Communication</p>

                                <p className="font-normal text-20 mt-[20px]">Your design partner should keep you in the loop and involve you in key decisions.</p>

                                <p className="font-semibold text-20 mt-[20px]">E. Ongoing Support</p>

                                <p className="font-normal text-20 mt-[20px]">A great design team doesn’t just deliver a product and disappear. Look for a company that offers updates and optimizations after launch.</p>

                                <h2 className="h3 mb-[20px] mt-[40px] font-semibold">4. Why Investing in Quality UI/UX Pays Off</h2>

                                <p className="font-normal text-20 mt-[20px]">Think of UI/UX design as an investment rather than an expense. A well-designed website or app can help you grow your business without the constant need for redesigns.</p>

                                <p className="font-semibold text-20 mt-[20px]">Long-Term Benefits:</p>

                                <ul className="list-disc mt-[20px] pl-[40px]">
                                    <li className="text-20 font-normal"><span className='font-semibold'>More Conversions - </span> A smooth experience turns visitors into customers.</li>
                                    <li className="text-20 font-normal"><span className='font-semibold'>Saves Money on Fixes - </span> Investing in quality upfront prevents costly redesigns later.</li>
                                    <li className="text-20 font-normal"><span className='font-semibold'>Builds Customer Loyalty - </span> Happy users will keep coming back and recommend your brand.</li>
                                    <li className="text-20 font-normal"><span className='font-semibold'>Gives You an Edge  - </span> In a competitive market, good design helps you stand out.</li>
                                </ul>

                                <h2 className="h3 mb-[20px] mt-[40px] font-semibold">5. Finding the Right Balance Between Cost and Quality</h2>

                                <p className="font-normal text-20 mt-[20px]">If you’re on a budget, there are ways to get great design without sacrificing quality.</p>

                                <p className="font-semibold text-20 mt-[20px]">A. Focus on What Matters Most</p>

                                <p className="font-normal text-20 mt-[20px]">Instead of trying to do everything at once, prioritize the features that will have the most impact on user experience.</p>

                                <p className="font-semibold text-20 mt-[20px]">B. Choose a Flexible Design Partner</p>

                                <p className="font-normal text-20 mt-[20px]">Work with a company that offers tailored solutions instead of rigid pricing plans.</p>

                                <p className="font-semibold text-20 mt-[20px]">C. Look at Value, Not Just Cost</p>

                                <p className="font-normal text-20 mt-[20px]">Instead of picking the cheapest option, find a company that gives you the best mix of quality and affordability.</p>

                                <h2 className="h3 mb-[20px] mt-[40px] font-semibold">Conclusion: Good UI/UX Design is a Smart Investment</h2>

                                <p className="font-normal text-20 mt-[20px]">Choosing a UI/UX design company isn’t just about price—it’s about getting a team that understands your business, your customers, and what makes great design work.</p>

                                <p className="font-normal text-20 mt-[20px]">By focusing on quality, you’ll create a better experience for your users, increase your sales, and strengthen your brand’s reputation. With <Link href="https://www.rarepixelsdesign.in/" target='_blank' className='text-[#ed0180]'>RarePixels Design</Link>, you get expert-driven, user-friendly solutions that help your business grow.</p>

                                <p className="font-semibold text-20 mt-[20px]">Looking for a design team that truly understands your needs? Contact Rare Pixels Design today!</p>
                            </article>
                        </div>
                    </div>
                </div>

            <RelatedBlogPopup
                currentBlogHref="/Blog/why-people-trust-some-websites"
                currentCategory="UI/UX"
            />
        </section>
    )
}

export default WhyDoWeTrustSomeWebsitesInSeconds