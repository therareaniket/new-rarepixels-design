"use client"

import Image from "next/image"
import "./clientele.css"

const Clientele = () => {
    return (
        <section className="section clientele-section" style={{ paddingTop: 0 }}>
            <div className="container relative">
                <div className="clientele-text absolute top-[0]">
                    <h2 className="font-semibold">Discover Our Valued Clients</h2>

                    {/* <p className="text-18 font-normal w-[585px] mt-[20px]">Anybody can talk about creativity. Our clients tell the story better. Behind every successful outcome is a partnership built on trust, collaboration, and shared ambition.</p> */}
                </div>

                <div className="clientele-logos-wrapper clientele-logos-desktop flex items-end">
                    <div className="clientele-logos flex flex-col">
                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-r-[0] rounded-tl-[20px] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/mugoray-logo.png" alt="djk-logo" width={188} height={121}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/mugoray-color-logo.png" alt="djk-logo" width={188} height={121}></Image>
                            </div>
                        </div>

                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-t-[0] border-r-[0] rounded-bl-[20px] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/pious-logo.png" alt="djk-logo" width={203} height={80}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/pious-color-logo.png" alt="djk-logo" width={203} height={80}></Image>
                            </div>
                        </div>
                    </div>

                    <div className="clientele-logos flex flex-col">
                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-r-[0] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/coglateral-logo.png" alt="djk-logo" width={270} height={56}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/coglateral-color-logo.png" alt="djk-logo" width={270} height={56}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-t-[0] border-r-[0] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/unipharma-logo.png" alt="djk-logo" width={242} height={62}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/unipharma-color-logo.png" alt="djk-logo" width={242} height={62}></Image>
                            </div>
                        </div>
                    </div>

                    <div className="clientele-logos flex flex-col">
                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-b-[0] border-r-[0] rounded-tl-[20px] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/dfolds-logo.png" alt="djk-logo" width={258} height={58}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/dfolds-color-logo.png" alt="djk-logo" width={258} height={58}></Image>
                            </div>
                        </div>

                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8]  border-r-[0] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/autobot-logo.png" alt="autobot-logo" width={266} height={44}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/autobot-color-logo.png" alt="autobot-logo" width={266} height={44}></Image>
                            </div>
                        </div>

                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-t-[0] border-r-[0] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/flashbook-logo.png" alt="flashbook-logo" width={256} height={31}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/flashbook-color-logo.png" alt="flashbook-logo" width={256} height={31}></Image>
                            </div>
                        </div>
                    </div>

                    <div className="clientele-logos flex flex-col">
                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-b-[0] border-r-[0] rounded-tl-[20px] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/djk-logo.png" alt="djk-logo" width={190} height={56}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/djk-color-logo.png" alt="djk-logo" width={190} height={56}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-b-[0] border-r-[0] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/blupeak-logo.png" alt="blupeak-logo" width={133} height={125}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/blupeak-color-logo.png" alt="blupeak-logo" width={133} height={125}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8]  border-r-[0] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/seereen-logo.png" alt="seereen-logo" width={224} height={36}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/seereen-color-logo.png" alt="seereen-logo" width={224} height={36}></Image>
                            </div>
                        </div>

                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-t-[0] border-r-[0] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/love-logo.png" alt="love-logo" width={163} height={138}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/love-color-logo.png" alt="love-logo" width={163} height={138}></Image>
                            </div>
                        </div>
                    </div>

                    <div className="clientele-logos flex flex-col">
                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-b-[0] rounded-tr-[20px] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/vnc-logo.png" alt="vnc-logo" width={111} height={130}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/vnc-color-logo.png" alt="vnc-logo" width={111} height={130}></Image>
                            </div>
                        </div>

                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-b-[0] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/achordix-logo.png" alt="achordix-logo" width={108} height={110}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/achordix-color-logo.png" alt="achordix-logo" width={108} height={110}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/steamovap-logo.png" alt="steamovap-logo" width={250} height={89}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/steamovap-color-logo.png" alt="steamovap-logo" width={250} height={89}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] border-t-[0] rounded-br-[20px] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/ventek-logo.png" alt="ventek-logo" width={190} height={56}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/ventek-color-logo.png" alt="ventek-logo" width={190} height={56}></Image>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="clientele-logos-wrapper clientele-logos-mobile hidden flex flex-col">
                    <div className="clientele-logos flex justify-end">
                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card border-b-[0] rounded-tl-[20px] rounded-tr-[20px]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/djk-logo.png" alt="djk-logo" width={190} height={56}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/djk-color-logo.png" alt="djk-logo" width={190} height={56}></Image>
                            </div>
                        </div>
                    </div>

                    <div className="clientele-logos flex justify-end">
                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card border-r-[0] border-b-[0] rounded-tl-[20px]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/vnc-logo.png" alt="vnc-logo" width={111} height={130}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/vnc-color-logo.png" alt="vnc-logo" width={111} height={130}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card  border-b-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/dfolds-logo.png" alt="djk-logo" width={258} height={58}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/dfolds-color-logo.png" alt="djk-logo" width={258} height={58}></Image>
                            </div>
                        </div>
                    </div>

                    <div className="clientele-logos flex justify-end">
                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card border-r-[0] border-b-[0] rounded-tl-[20px]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/blupeak-logo.png" alt="blupeak-logo" width={133} height={125}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/blupeak-color-logo.png" alt="blupeak-logo" width={133} height={125}></Image>
                            </div>
                        </div>

                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card border-r-[0] border-b-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/achordix-logo.png" alt="achordix-logo" width={108} height={110}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/achordix-color-logo.png" alt="achordix-logo" width={108} height={110}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card  border-b-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/mugoray-logo.png" alt="djk-logo" width={188} height={121}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/mugoray-color-logo.png" alt="djk-logo" width={188} height={121}></Image>
                            </div>
                        </div>
                    </div>

                    <div className="clientele-logos flex justify-end">
                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card border-r-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/coglateral-logo.png" alt="djk-logo" width={270} height={56}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/coglateral-color-logo.png" alt="djk-logo" width={270} height={56}></Image>
                            </div>
                        </div>

                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card border-r-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/autobot-logo.png" alt="autobot-logo" width={266} height={44}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/autobot-color-logo.png" alt="autobot-logo" width={266} height={44}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/seereen-logo.png" alt="seereen-logo" width={224} height={36}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/seereen-color-logo.png" alt="seereen-logo" width={224} height={36}></Image>
                            </div>
                        </div>
                    </div>

                    <div className="clientele-logos flex justify-end">
                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card border-t-[0] border-r-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/steamovap-logo.png" alt="steamovap-logo" width={250} height={89}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/steamovap-color-logo.png" alt="steamovap-logo" width={250} height={89}></Image>
                            </div>
                        </div>

                        <div className="w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card border-t-[0] border-r-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/pious-logo.png" alt="djk-logo" width={203} height={80}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/pious-color-logo.png" alt="djk-logo" width={203} height={80}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card border-t-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/unipharma-logo.png" alt="djk-logo" width={242} height={62}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/unipharma-color-logo.png" alt="djk-logo" width={242} height={62}></Image>
                            </div>
                        </div>
                    </div>

                    <div className="clientele-logos flex justify-end">
                        <div className="w-[320px] h-[174px] clientele-logo-card border-[2px] border-[#d8d8d8] border-t-[0]  rounded-bl-[20px] border-r-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/flashbook-logo.png" alt="flashbook-logo" width={256} height={31}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/flashbook-color-logo.png" alt="flashbook-logo" width={256} height={31}></Image>
                            </div>
                        </div>

                        <div className="w-[320px] h-[174px] clientele-logo-card border-[2px] border-[#d8d8d8] border-t-[0] border-r-[0]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/love-logo.png" alt="love-logo" width={163} height={138}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/love-color-logo.png" alt="love-logo" width={163} height={138}></Image>
                            </div>
                        </div>

                        <div className=" w-[320px] h-[174px] clientele-logo-card border-[2px] border-[#d8d8d8] border-t-[0] rounded-br-[20px]">
                            <div className="client-logos-animate">
                                <Image className="face client-logo-img front" src="/hm-client-section/ventek-logo.png" alt="ventek-logo" width={190} height={56}></Image>
                                <Image className="face client-logo-img back" src="/hm-client-section/ventek-color-logo.png" alt="ventek-logo" width={190} height={56}></Image>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Clientele