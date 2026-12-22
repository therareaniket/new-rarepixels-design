import { ServicePageData } from "@/types/service";
// Import your dedicated SVG components for this service:
// import UiUxHeroBgSvg from "@/components/services/svgs/ui-ux/UiUxHeroBgSvg";
// import UiUxHeroArtboardSvg from "@/components/services/svgs/ui-ux/UiUxHeroArtboardSvg";

import { ServicesToolSlot, ServicesToolsRow } from "@/types/service";

const emptySlot = (id: string, opacity?: number): ServicesToolSlot => ({ id, kind: opacity ? "faded" : "empty", bgColor: "#F8F8FA", opacity, });

const logoSlot = (
    id: string,
    imageUrl: string,
    altText: string,
    width = 90,
    height = 90
): ServicesToolSlot => ({
    id,
    kind: "logo",
    imageUrl,
    altText,
    width,
    height,
});

const uiUxDesktopRows: ServicesToolsRow[] = [
    {
        id: "d-row-1",
        slots: [
            emptySlot("d1-1"), emptySlot("d1-2"), emptySlot("d1-3"), emptySlot("d1-4"), emptySlot("d1-5"),
            emptySlot("d1-6"), emptySlot("d1-7"), emptySlot("d1-8", 0.5), emptySlot("d1-9"), emptySlot("d1-10"),
            emptySlot("d1-11", 0.5), emptySlot("d1-12"), emptySlot("d1-13"), emptySlot("d1-14"), emptySlot("d1-15"),
        ],
    },
    {
        id: "d-row-2",
        slots: [
            emptySlot("d2-1"),
            logoSlot("d2-2", "/services-detail/services-detail-tools/adobe-logo-2.png", "adobe-logo", 90, 88),
            emptySlot("d2-3"), emptySlot("d2-4"), emptySlot("d2-5"),
            logoSlot("d2-6", "/services-detail/services-detail-tools/figma-logo-2.png", "figma-logo", 60, 20),
            emptySlot("d2-7"), emptySlot("d2-8"),
            logoSlot("d2-9", "/services-detail/services-detail-tools/miro-logo-2.png", "miro-logo", 90, 90),
            emptySlot("d2-10"), emptySlot("d2-11"),
            logoSlot("d2-12", "/services-detail/services-detail-tools/canva-logo-2.png", "canva-logo", 90, 34),
            emptySlot("d2-13"), emptySlot("d2-14"), emptySlot("d2-15"),
        ],
    },
    {
        id: "d-row-3",
        isCenterRow: true,
        slots: [
            emptySlot("d3-1"),
            emptySlot("d3-2", 0.5),
            logoSlot("d3-3", "/services-detail/services-detail-tools/notion-logo-2.png", "notion-logo", 90, 90),
            emptySlot("d3-4", 0.5),
            logoSlot("d3-5", "/services-detail/services-detail-tools/blender-logo-2.png", "blender-logo", 90, 74),
            emptySlot("d3-6"),
        ],
    },
    {
        id: "d-row-4",
        slots: [
            emptySlot("d4-1"),
            logoSlot("d4-2", "/services-detail/services-detail-tools/wix-logo-2.png", "wix-logo", 90, 35),
            emptySlot("d4-3"),
            logoSlot("d4-4", "/services-detail/services-detail-tools/corel-logo-2.png", "corel-logo", 120, 90),
            emptySlot("d4-5"), emptySlot("d4-6"),
            logoSlot("d4-7", "/services-detail/services-detail-tools/invision-logo-2.png", "invision-logo", 190, 32),
            emptySlot("d4-8"), emptySlot("d4-9", 0.5),
            logoSlot("d4-10", "/services-detail/services-detail-tools/framer-logo-2.png", "framer-logo", 90, 90),
            emptySlot("d4-11"),
            logoSlot("d4-12", "/services-detail/services-detail-tools/sketch-logo-2.png", "sketch-logo", 90, 82),
            emptySlot("d4-13"), emptySlot("d4-14"), emptySlot("d4-15"),
        ],
    },
    {
        id: "d-row-5",
        slots: [
            emptySlot("d5-1"), emptySlot("d5-2"), emptySlot("d5-3", 0.5), emptySlot("d5-4"), emptySlot("d5-5"),
            emptySlot("d5-6"), emptySlot("d5-7"), emptySlot("d5-8"), emptySlot("d5-9"), emptySlot("d5-10"),
            emptySlot("d5-11"), emptySlot("d5-12", 0.5), emptySlot("d5-13"), emptySlot("d5-14"), emptySlot("d5-15"),
        ],
    },
];

export const brandIdentityDesign: ServicePageData = {
    slug: "brand-identity",
    seo: {
        title: "Brand Identity Design",
        description: "Experience strategy, interface design, interaction design, design systems, and product design.",
    },

    hero: {
        title: "Brand Identity Design Services. Built Around Who You Are.",
        description: "Brand strategy, logo and visual identity, guidelines, packaging, rebranding, collateral, and print, covering everything it takes to build a brand people recognise and remember. ",
        watermarkText: "Brand Identity Design",
        backgroundColor: "#FFFFFF",
        headingColor: "#111111",
        textColor: "#4A4A4A",
        watermarkColor: "#FFE3F6",
        backgroundSvg: (
            <svg viewBox="0 0 1440 700" fill="none" className="w-full h-full">
                {/* Paste your services-detail-hero-bg.svg paths here */}
            </svg>
        ),
        artboardSvg: (
            <svg width="351" height="351" viewBox="0 0 351 351" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M139.686 6.4635C138.874 6.55084 138.07 6.65564 137.258 6.76044C138.061 6.65564 138.874 6.55957 139.686 6.4635Z" fill="#FFC6EC" />
                <path d="M88.9375 22.8207L93.3736 20.4305C93.3736 20.4305 93.3648 20.4305 93.3561 20.4305C93.4783 20.3607 93.6094 20.2996 93.7316 20.2298C94.1945 19.9943 94.666 19.7675 95.1288 19.532C94.8232 19.689 94.5088 19.8198 94.2031 19.9769C94.9105 19.6018 95.6004 19.2441 96.3164 18.8777L99.4252 17.4645C99.1458 17.5866 98.8838 17.7349 98.6043 17.857C102.403 16.1036 106.298 14.4985 110.288 13.1027C127.326 9.08993 144.913 7.41502 175.188 6.90906C119.108 9.67441 99.8444 17.6651 93.3823 20.413C91.8891 21.1894 90.3958 21.9745 88.9375 22.8033V22.8207Z" fill="#FFC6EC" />
                <path d="M133.586 5.10289C135.769 4.57076 137.978 4.05607 139.865 3.62862L141.043 3.39309C147.514 2.38116 160.334 4.39629 175.196 6.9261C173.913 6.75163 172.638 6.59461 171.363 6.46376C146.728 3.66352 139.62 4.11714 133.586 5.10289Z" fill="#FFC6EC" />
                <path d="M151.747 1.59672C153.694 1.34374 156.096 1.06459 157.982 0.855225C158.008 0.855225 158.034 0.855225 158.069 0.855225C158.427 0.94246 158.48 0.959906 175.194 6.92678C155.764 1.77991 153.851 1.72757 151.258 1.66651C151.415 1.64034 151.59 1.62289 151.756 1.60544L151.747 1.59672Z" fill="#FFC6EC" />
                <path d="M234.695 340.374C234.276 340.522 233.839 340.679 233.394 340.837C230.277 341.883 226.425 343.087 223.439 344.003C220.374 344.884 216.226 345.861 213.117 346.594C253.592 336.719 288.121 314.561 315.75 280.749L307.978 290.327C307.009 291.418 306.145 292.386 305.341 293.267C302.459 296.259 299.054 299.731 295.596 303.046C293.439 305.009 290.775 307.364 287.09 310.627C285.187 312.154 282.96 313.846 280.681 315.538C261.05 330.002 247.637 335.323 234.704 340.374H234.695Z" fill="#FFC6EC" />
                <path d="M166.391 0.479792C166.644 0.392557 166.984 0.270429 167.246 0.174471C167.264 0.174471 167.281 0.174471 167.299 0.174471C169.116 0.0872357 170.233 0.0610642 170.347 0.0610642C171.369 0.0436172 172.67 0.0087235 173.762 0C171.701 0.0785115 171.648 0.139577 170.722 1.35214C171.113 2.75954 172.603 4.62055 175.194 6.93518C166.95 2.35534 166.696 1.49172 166.391 0.488516V0.479792Z" fill="#FFC6EC" />
                <path d="M338.854 239.522C306.683 315.408 226.117 344.448 197.666 349.246C197.527 349.264 197.396 349.281 197.256 349.299C195.745 349.482 193.868 349.674 192.418 349.839L189.423 350.101C189.37 350.101 189.318 350.101 189.266 350.11C206.067 348.557 321.528 314.527 347.507 209.81C347.228 211.363 346.94 212.872 346.66 214.285C344.731 221.587 341.77 231.139 339.273 238.414C339.133 238.798 338.993 239.147 338.854 239.513V239.522Z" fill="#FFC6EC" />
                <path d="M180.106 1.3507C176.115 2.85115 175.914 3.71477 175.189 6.92502C172.273 0.399841 178.324 0.277712 183.66 0.164307C185.529 0.260265 188.018 0.434734 189.886 0.565587L191.659 0.72261C188.926 0.539417 183.241 0.164305 180.106 1.34198V1.3507Z" fill="#FFC6EC" />
                <path d="M179.149 350.616C178.477 350.633 177.813 350.642 177.141 350.651H176.861C176.756 350.651 176.643 350.651 176.529 350.651C175.77 350.651 175.027 350.651 174.276 350.651C173.63 350.651 172.993 350.642 172.425 350.633C172.39 350.633 172.355 350.633 172.32 350.633C185.629 350.398 376.303 278.211 345.495 131.56C345.495 131.569 345.495 131.586 345.503 131.595C346.56 135.73 347.59 141.295 348.472 145.456C349.328 150.787 350.027 157.966 350.612 163.331C353.756 294.89 196.597 348.915 179.149 350.607V350.616Z" fill="#FFC6EC" />
                <path d="M207.9 3.05258C208.258 3.12237 208.624 3.20088 208.991 3.27067C187.535 -0.401921 178.584 4.89324 175.188 6.92582C181.265 0.243617 191.832 0.37447 207.9 3.05258Z" fill="#FFC6EC" />
                <path d="M328.369 89.1714C405.827 238.343 188.868 343.662 162.924 350.205C162.749 350.196 162.565 350.179 162.382 350.161L161.247 350.074C161.072 350.056 160.88 350.039 160.697 350.03C159.369 349.917 157.789 349.751 156.453 349.611C156.287 349.594 156.112 349.577 155.938 349.55C186.667 326.215 224.06 313.496 253.689 288.399C268.185 276.116 302.146 247.355 321.995 208.884C361.702 131.917 326.361 82.8294 309.018 61.7185C309.63 62.4251 310.223 63.1143 310.808 63.8034L313.734 67.2928C318.318 73.5999 324.099 82.2362 328.23 88.8922C328.282 88.9794 328.326 89.0667 328.378 89.1539L328.369 89.1714Z" fill="#FFC6EC" />
                <path d="M215.828 4.72849C215.723 4.70232 215.618 4.67615 215.513 4.64998C215.784 4.71104 216.09 4.77211 216.343 4.83317C218.273 5.26062 220.814 5.9585 222.718 6.48191C226.647 7.57235 231.852 9.16875 235.659 10.6169C237.991 11.4979 241.108 12.6669 243.405 13.6439C246.164 14.8129 249.78 16.5052 252.487 17.7701C255.264 19.0699 258.888 20.9717 261.533 22.5244C264.642 24.3476 268.476 26.703 271.899 28.9013C306.969 52.9956 334.66 91.6669 330.826 135.276C321.788 238.117 205.191 308.664 161.293 335.227C151.163 341.357 145.802 345.62 145.208 348.016C145.112 347.998 145.016 347.981 144.92 347.963C142.518 347.518 139.479 346.882 137.095 346.376C137.008 346.358 136.929 346.341 136.842 346.323C135.986 346.027 135.366 344.805 134.781 344.108C136.772 340.278 140.693 337.513 161.8 323.695C216.107 288.155 270.755 247.285 302.646 189.37C374.628 58.6223 235.013 -9.01102 175.204 6.92681C186.809 2.45166 200.912 1.95442 215.836 4.72849H215.828Z" fill="#FFC6EC" />
                <path d="M155.12 309.074C122.076 332.401 114.2 337.958 124.652 343.104C124.539 343.07 124.425 343.035 124.321 343.008C122.723 342.511 120.88 341.901 119.09 341.307C117.867 340.889 116.662 340.461 115.448 340.025C100.656 333.151 113.553 323.66 144.353 301.014C178.436 275.951 220.85 244.764 256.854 199.123C363.102 64.4235 249.702 -2.23273 175.205 6.92694C259.858 -11.3924 441.992 106.584 155.129 309.074H155.12Z" fill="#FFC6EC" />
                <path d="M135.679 282.848C97.1515 312.369 82.6992 323.43 101.832 334.439C101.684 334.369 101.535 334.3 101.387 334.23C98.182 332.703 94.1912 330.601 91.1174 329.031C76.1935 320.316 82.1578 310.205 90.8204 300.583C127.069 260.324 175.211 233.639 212.333 194.383C331.82 68.006 251.664 5.17065 175.185 6.92407C253.123 -0.185582 392.31 86.2643 135.679 282.848Z" fill="#FFC6EC" />
                <path d="M105.907 258.442C69.1867 287.832 56.1142 303.621 75.7012 319.507C72.3479 317.152 68.1039 313.828 64.7594 311.272C63.074 309.885 61.3275 308.384 59.6421 306.919C44.4039 292.979 52.953 285.459 155.446 195.284C304.013 64.58 237.052 18.424 188.647 8.76709C232.563 16.941 355.002 59.0755 105.916 258.442H105.907Z" fill="#FFC6EC" />
                <path d="M177.148 7.08228C180.764 7.40542 184.642 7.96436 188.642 8.75912C183.48 7.79843 179.41 7.30935 177.148 7.08228Z" fill="#FFC6EC" />
                <path d="M175.203 6.92407C175.325 6.92407 176.015 6.96774 177.159 7.08128C176.496 7.02014 175.841 6.96774 175.203 6.92407Z" fill="#FFC6EC" />
                <path d="M112.754 200.883C51.8538 249.84 28.9921 272.242 48.8062 296.571C48.6665 296.432 48.553 296.301 48.422 296.161C45.3045 292.82 41.5582 288.389 38.6328 285.004C38.5717 284.926 38.5106 284.856 38.4495 284.777C21.1154 262.07 37.681 238.185 109.183 182.686C295.718 37.9021 196.901 10.8679 175.192 6.92493C191.006 8.92261 323.636 31.342 112.746 200.892L112.754 200.883Z" fill="#FFC6EC" />
                <path d="M100.145 161.724C31.2372 213.141 12.2615 239.442 25.1594 265.743C24.6354 264.88 24.1289 264.016 23.6312 263.17L23.1509 262.341C22.8015 261.739 22.4784 261.172 22.1553 260.596L18.217 253.025C17.7367 252.047 17.2739 251.088 16.8198 250.146C1.42438 214.903 59.7226 172.507 98.4251 144.382C224.479 52.7678 209.747 19.069 175.192 6.93457C204.7 14.6287 256.457 45.0999 100.154 161.733L100.145 161.724Z" fill="#FFC6EC" />
                <path d="M96.7852 121.796C36.6182 164.131 0.570369 192.465 8.07159 227.804C7.70483 226.6 7.34681 225.405 6.99751 224.228C5.79242 219.822 4.60481 214.867 3.61804 210.915C-1.54287 175.699 34.8455 148.857 94.6369 107.987C134.134 80.9877 207.662 30.7316 175.186 6.92517C226.14 30.7665 128.772 99.2809 96.7764 121.796H96.7852Z" fill="#FFC6EC" />
                <path d="M92.3812 90.6522C24.5733 134.592 1.53692 154.534 0.323098 184.788C0.288168 184.186 0.24451 183.592 0.218313 182.999L0 175.602L0.165973 168.431C0.200903 167.611 0.235837 166.808 0.2795 165.988C2.88179 134.235 45.2519 108.064 98.8171 74.9935C136.489 51.728 179.2 25.3656 175.192 6.92407C192.831 25.5662 132.385 64.7347 92.3812 90.6522Z" fill="#FFC6EC" />
                <path d="M96.7581 62.6079C34.3032 98.0341 10.8041 115.228 3.32031 141.181C4.26342 136.688 5.78291 131.009 7.06659 126.194C7.35476 125.199 7.64294 124.213 7.93984 123.219C18.0957 96.839 52.1176 77.9002 111.176 46.862C152.943 24.905 166.705 16.3211 175.193 6.93457C170.329 20.8834 139.469 38.3915 96.7581 62.6167V62.6079Z" fill="#FFC6EC" />
                <path d="M16.8681 100.346C17.1214 99.8224 17.3746 99.2903 17.6278 98.7581L21.1819 91.7445L23.5659 87.5572C24.0112 86.7982 24.4566 86.0306 24.9195 85.2629C32.9708 72.7708 47.5366 63.4716 68.3637 52.5759C102.778 34.5706 139.717 22.4711 175.188 6.93457C164.124 13.9657 143.795 23.2999 118.052 35.1115C49.7635 66.4463 28.7007 80.0026 16.8594 100.355L16.8681 100.346Z" fill="#FFC6EC" />
                <path d="M38.1572 66.2288C38.4803 65.8275 38.7859 65.4524 39.1177 65.0424C39.336 64.7894 39.5369 64.5365 39.7552 64.2747C40.0172 63.9607 40.2879 63.6379 40.5586 63.3239C43.1434 60.323 46.0513 57.0866 48.3742 54.4695C63.6386 38.8457 106.306 22.8556 175.188 6.93518C70.7119 38.2089 50.4962 52.8819 38.1484 66.2375L38.1572 66.2288Z" fill="#FFC6EC" />
                <path d="M66.8072 37.7617C69.3571 35.8076 72.1515 33.7576 74.5442 31.978C75.0419 31.6377 75.531 31.2975 76.0375 30.966C92.6118 20.5153 125.944 12.4286 175.195 6.92407C144.57 11.469 89.765 21.7191 64.6328 39.5325C65.3751 38.9219 66.0911 38.3374 66.8072 37.7617Z" fill="#FFC6EC" />
                <path d="M136.315 6.89146C132.228 7.44977 128.193 8.17382 124.238 9.08107C117.208 10.2413 116.343 10.5204 111.008 12.2564C111.156 12.1954 111.331 12.1256 111.479 12.0645C114.16 11.0177 117.793 9.77022 120.518 8.80191C120.535 8.80191 120.561 8.78446 120.587 8.77574C127.015 6.70827 134.559 6.4204 143.309 6.0889C142.908 6.1238 142.515 6.17614 142.113 6.21103C146.584 5.7923 151.125 5.56549 155.727 5.57422C162.809 5.92316 163.743 5.99294 175.192 6.91763C157.002 6.16741 148.776 6.28954 136.323 6.88274L136.315 6.89146ZM139.685 6.46401C138.873 6.55125 138.07 6.65593 137.258 6.76061C138.061 6.65593 138.873 6.55997 139.685 6.46401Z" fill="#FFC6EC" />
            </svg>
        ),
    },

    multidescription: {
        section1Title: "An Identity Should Be Recognised Before It Is Read.",
        section1Description1: "Your name, your logo, your colours, and the way you speak all tell people who you are before you say a word. We design that identity from your strategy outward: who you serve, what makes you different, and how you want to be remembered. The result is a brand that looks consistent, sounds like you, and works everywhere it appears.",
        section1Description2: "Our brand work starts with strategy, moves through original design, and ends with guidelines your team can use without us. As a brand identity design company with teams in Ahmedabad, India and Pennsylvania, USA, we work with businesses across India, the USA, the UK, and the Middle East. ",

        section2Title: "What Brand Identity Design Covers, and When You Need It",
        section2Description1: "Brand identity design is the process of creating the visual and verbal elements that represent a business, such as its logo, colours, typography, imagery, and voice, together with the rules for using them consistently. A clear identity makes a business recognisable, helps it feel trustworthy, and keeps every touchpoint, from a website to a shipping box, looking and sounding like the same company.",
        section2Description2: "It starts with strategy, not decoration. Before anything is drawn, we define who the brand is for, what it stands for, and how it differs from competitors, because a logo can only communicate what the strategy has decided. ",
        section2Description3: "At Rare Pixels, brand identity begins with strategy, is designed from a blank page, and is handed over with guidelines your team can use on its own. ",
    },

    subServices: {
        sectionBgColor: "#ED0180",
        titleColor: "#ffffff",
        title: "Seven Brand Disciplines. One Consistent Identity.",
        description: " From the first strategy workshop to the last printed piece, each sub-service works as a standalone engagement or as part of a full brand build.",
        cards: [
            {
                id: "experience-strategy",
                title: " Brand Strategy & Positioning ",
                titleColor: "#000000",
                description: "Brand strategy defines who your brand is for, what it stands for, and why customers should choose it over the alternatives. Positioning is the specific place you want to hold in your customers' minds. We run workshops, review your market and competitors, and write a strategy covering audience, value proposition, personality, and messaging. It becomes the brief for every design decision that follows. ",
                bgColor: "#FFF0FA",
                variant: "chevron-left",
            },

            {
                id: "website-design",
                title: "Visual Identity Design ",
                titleColor: "#000000",
                description: "Visual identity design creates the look of your brand: the logo, colour palette, typography, imagery style, icons, and graphic patterns. We explore several creative directions, refine the one you choose, and test it on real applications such as a website header, a social profile, and a business card, so it works in use and not only on one artboard. ",
                bgColor: "#ffffff",
                variant: "card-tr",
            },

            {
                id: "product-design",
                title: "Brand Guidelines ",
                titleColor: "#000000",
                description: "Brand architecture defines how the brands, products, and services inside one business relate to each other, such as a master brand with sub-brands. Brand guidelines document how the identity is used: logo rules, colours, typography, imagery, and voice, with do and don't examples. Together they let your team and partners apply the brand consistently without asking us. ",
                bgColor: "#FFE3F6",
                variant: "card-ml",
            },

            {
                id: "proro-validation",
                title: "Packaging Design ",
                titleColor: "#000000",
                description: "Packaging design shapes how a product looks, feels, and communicates on a shelf or in a customer's hands. We design labels, boxes, pouches, and inserts, covering structure, graphics, information hierarchy, and print specifications, and we prepare print-ready files for your manufacturer. Product design here means the look and finish details that carry your brand, not product engineering. ",
                bgColor: "#ffffff",
                variant: "card-midc",
            },

            {
                id: "design-system",
                title: "Rebranding ",
                titleColor: "#000000",
                description: "A rebrand is a considered change to part or all of a brand, usually because the business has changed. It can be a refresh that keeps the recognition you have built, or a full rebrand with new positioning, naming, and identity. We begin with an audit of what is working, so we keep what customers already recognise, change what holds you back, and plan the rollout across every touchpoint. ",
                bgColor: "#FFE3F6",
                variant: "card-mr",
            },

            {
                id: "interface-design",
                title: "Brand Collateral ",
                titleColor: "#000000",
                description: "Brand collateral is the set of materials that put your identity in front of people: sales decks, pitch presentations, proposals, brochures, one-pagers, stationery, and email templates. We design them as a system with editable templates, so your team can produce new materials that look as if they came from the same company. ",
                bgColor: "#ffffff",
                variant: "card-bl",
            },

            {
                id: "interaction-design",
                title: "Print & Graphic Design ",
                titleColor: "#000000",
                description: "Graphics and print media design carries your brand into the physical world: brochures, catalogues, posters, banners, outdoor advertising, signage, and trade show materials. Each piece is designed for its format and viewing distance, prepared with the right colour mode, bleed, and resolution, and supplied as print-ready files. ",
                bgColor: "#FFF0FA",
                variant: "chevron-right",
            },
        ]
    },

    servicesBuildFor: {
        title: "Who We Build Brands For.",
        description: "A new identity helps most when the business is at a turning point. The right engagement depends on where your brand is today.",
        titleColor: "#000",
        descriptionColor: "#000",

        cards: [
            {
                bgColor: "#FFF0FA",
                id: "launching-product",
                title: "Startups and new businesses ",
                titleColor: "#000",
                description: "You are launching and need an identity that looks established from day one, and a clear way for your team to describe what you do. ",
                textColor: "#000",
            },
            {
                bgColor: "#FFE3F6",
                id: "underperformin-product",
                title: "Businesses that have outgrown their brand ",
                titleColor: "#000",
                description: "Your logo or look was made when the business was smaller or different, and it no longer matches the quality of your work or the customers you want. ",
                textColor: "#000",
            },
            {
                bgColor: "#FFC6EC",
                id: "product-teams",
                title: "Product and consumer brands ",
                titleColor: "#000",
                description: "You sell physical products and need packaging, labels, and print materials that stand out on a shelf and stay consistent across a range. ",
                textColor: "#000",
            },
            {
                bgColor: "#FF98DA",
                id: "rebuilding-website",
                title: "Companies merging or expanding ",
                titleColor: "#000",
                description: "You are combining brands, adding products, or entering new markets, and need a structure and guidelines that keep everything coherent. ",
                textColor: "#000",
            },
        ],

        lineHeightBgColor: "#FFE3F6",
        activeBtnBgColor: "#ED0180",
        activeBtnTextColor: "#fff",
        btnBgColor: "#FFFFFF",
        btnTextColor: "#000000",
        btnBorderColor: "#FFC6EC"
    },

    servicesProcess: {
        title: " How We Build Every Brand Identity.",
        description: "Eight stages, each building on the one before it, with strategy agreed before any design begins.",
        titleColor: "#000",
        textColor: "#000",

        cards: [
            {
                id: "discovery-brief",
                numberText: "01",
                activeBgColor: "#ED0180",
                title: "Discovery & Brand Audit ",
                titleColor: "#000",
                activeTitleColor: "#fff",
                description1: "We learn the business before we design anything. ",
                description2: "Stakeholder interviews, a review of your current brand and materials, your goals, audience, and constraints. The output is a brand audit and a written brief that both sides approve. ",
                textColor: "#000",
                activeTextColor: "#fff",
            },

            {
                id: "user-strategy",
                numberText: "02",
                activeBgColor: "",
                bgColor: "#FFF0FA",
                title: "Market & Audience Research ",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "We look at who you are speaking to, and who else is speaking to them. ",
                description2: "Competitor and category analysis, audience insight, and a map of where your brand can stand out. The output is a short research summary with the positioning opportunities we found. ",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "competitor-analysis",
                numberText: "03",
                activeBgColor: "",
                bgColor: "#FFF0FA",
                title: "Brand Strategy & Messaging ",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "The strategy decides what the design has to say. ",
                description2: "Positioning, value proposition, brand personality, messaging pillars, and tone of voice, agreed in a workshop and written up as a strategy document. ",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "information-wireframes",
                numberText: "04",
                activeBgColor: "",
                bgColor: "#FFF0FA",
                title: "Creative Direction & Concepts ",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "Several directions are explored, and one is chosen. ",
                description2: "Moodboards and two to three creative directions that show how the strategy could look. You choose a direction, and detailed design begins from that choice. ",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "mood-board-design",
                numberText: "05",
                activeBgColor: "",
                bgColor: "#FFF0FA",
                title: "Identity Design ",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "The chosen direction becomes a complete identity. ",
                description2: "Logo suite, colour palette, typography, imagery style, icons, and patterns, tested together on real applications such as a website header, a social profile, and a label. ",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "ui-prototype",
                numberText: "06",
                activeBgColor: "",
                bgColor: "#FFF0FA",
                title: "Refinement & Brand Guidelines ",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "The identity is refined and documented. ",
                description2: "Structured rounds of feedback, final adjustments, and practical brand guidelines covering logo use, colour, typography, imagery, voice, and do and don't examples. ",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "testing-refinement",
                numberText: "07",
                activeBgColor: "",
                bgColor: "#FFF0FA",
                title: "Applications & Rollout Materials ",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "The identity is applied to the materials you use every day. ",
                description2: "Stationery, presentation and social templates, and packaging or signage as scoped, so the brand is ready to use from launch day. ",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "design-qa",
                numberText: "08",
                activeBgColor: "",
                bgColor: "#FFF0FA",
                title: "Launch & Handover ",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "Your team can carry the brand forward. ",
                description2: "Editable source files, print-ready and digital export sets, a guidelines walkthrough for your team, and rollout support in the first weeks after launch. ",
                activeTextColor: "",
                textColor: "#000",
            },
        ]
    },

    servicesTeamEngaged: {
        title: "Three Ways to Work With Us on Your Brand. ",
        description: "Every brand project is scoped in writing before design starts. Most fit one of three models, and we recommend the one that suits your stage, your budget, and how much of the brand already exists.",

        card1Title: "Fixed-Scope Project",
        card1Description: "Best when you know what you need, such as a logo and visual identity, a packaging range, or a full identity with guidelines. You agree the deliverables, the number of creative directions and feedback rounds, a fixed price, and milestones up front. Anything outside the scope is handled through a written change request. ",

        card2Title: "Phased Delivery",
        card2Description: "Best when the brand is being built from the ground up. We start with strategy and positioning, then move to identity design, and later to applications such as packaging, collateral, and print. You commit one phase at a time, so each stage is informed by the one before it. ",

        card3Title: "Brand retainer ",
        card3Description: "Best for continuing brand work. A designer or team works with you each month on new collateral, campaign design, packaging variants, and brand upkeep, keeping everything consistent with the guidelines. This suits growing businesses that produce new brand materials regularly. ",

        tableTitle1: "Engagement model",
        tableTitle2: "Best for",
        tableTitle3: "Cost certainty",
        tableTitle4: "Flexibility",

        tableRow1Title1: "Fixed-scope brand project ",
        tableRow1Description1: "A clear need such as an identity or a packaging range ",
        tableRow1Description2: "High: price agreed up front ",
        tableRow1Description3: "Lower: changes follow a change request ",

        tableRow2Title1: "Phased brand build ",
        tableRow2Description1: "New brands and full rebrands ",
        tableRow2Description2: "Medium: priced one phase at a time ",
        tableRow2Description3: "High: later phases adjust to earlier findings ",

        tableRow3Title1: "Brand retainer ",
        tableRow3Description1: "Ongoing collateral, campaigns, and upkeep ",
        tableRow3Description2: "Predictable monthly cost ",
        tableRow3Description3: "High: priorities can change each month ",

        bottomNote: "Unsure where to begin? Many clients start with a brand audit or a strategy phase, and choose a model once the direction is clear.",
    },

    servicesVideo: {
        title: "From First Sketch to Final Screen",
        titleColor: "#000",
        description: "Every great digital product starts with understanding the problem. From early research and wireframes to visual design and final interactions, we bring every detail together to create an experience that feels intuitive, looks purposeful and works the way people expect. Here's a closer look at how we turn ideas into meaningful digital experiences.",
        textColor: "#000",
        videoUrl: '/services-detail/ui-ux-wireframe.mp4' as "string",
        thumbnailUrl: '/services-detail/ui-ux-thumbnail.webp' as "string",
    },

    servicesTools: {
        title: "Tools We Design With",
        titleColor: "#000000",
        description: "We use industry-standard tools, so your brand files open in the software your team and printers already use. These are the tools we use most often.",
        descriptionColor: "#000000",
        defaultCardBgColor: "#F8F8FA",
        desktopRows: uiUxDesktopRows,
        tabletRows: [
            {
                id: "t-row-1",
                slots: [
                    emptySlot("t1-1"), emptySlot("t1-2"), emptySlot("t1-3", 0.5), emptySlot("t1-4"), emptySlot("t1-5"),
                ],
            },
            {
                id: "t-row-2",
                slots: [
                    logoSlot("t2-1", "/services-detail/services-detail-tools/figma-logo-2.png", "figma-logo", 60, 90),
                    emptySlot("t2-2"),
                    logoSlot("t2-3", "/services-detail/services-detail-tools/wix-logo-2.png", "wix-logo", 150, 150),
                    emptySlot("t2-4", 0.5),
                    logoSlot("t2-5", "/services-detail/services-detail-tools/canva-logo-2.png", "canva-logo", 150, 150),
                ],
            },
            {
                id: "t-row-3",
                slots: [
                    emptySlot("t3-1"),
                    logoSlot("t3-2", "/services-detail/services-detail-tools/adobe-logo-2.png", "adobe-logo", 90, 88),
                    emptySlot("t3-3"),
                    logoSlot("t3-4", "/services-detail/services-detail-tools/blender-logo-2.png", "blender-logo", 90, 74),
                    emptySlot("t3-5"),
                ],
            },
            {
                id: "t-row-4",
                isCenterRow: true,
                slots: [
                    logoSlot("t4-1", "/services-detail/services-detail-tools/notion-logo-2.png", "notion-logo", 150, 150),
                    logoSlot("t4-2", "/services-detail/services-detail-tools/framer-logo-2.png", "framer-logo", 90, 90),
                ],
            },
            {
                id: "t-row-5",
                slots: [
                    emptySlot("t5-1"),
                    logoSlot("t5-2", "/services-detail/services-detail-tools/miro-logo-2.png", "miro-logo", 90, 90),
                    emptySlot("t5-3"),
                    logoSlot("t5-4", "/services-detail/services-detail-tools/invision-logo-2.png", "invision-logo", 90, 32),
                    emptySlot("t5-5"),
                ],
            },
            {
                id: "t-row-6",
                slots: [
                    emptySlot("t6-1", 0.5), emptySlot("t6-2"),
                    logoSlot("t6-3", "/services-detail/services-detail-tools/sketch-logo-2.png", "sketch-logo", 90, 82),
                    emptySlot("t6-4"),
                    logoSlot("t6-5", "/services-detail/services-detail-tools/corel-logo-2.png", "corel-logo", 120, 90),
                ],
            },
            {
                id: "t-row-7",
                slots: [
                    emptySlot("t7-1"), emptySlot("t7-2"), emptySlot("t7-3"), emptySlot("t7-4", 0.5), emptySlot("t7-5"),
                ],
            },
        ],
    },

    servicesFaq: {
        title: "FAQs",
        description: "Straightforward answers to the questions most clients ask before commissioning a brand identity",
        initialVisibleCount: 5,
        items: [
            {
                id: "ui-ux-1",
                question: "What is the difference between a logo, a brand identity, and branding? ",
                answer: "A logo is a single mark. A brand identity is the full system around it: the logo suite, colours, typography, imagery, and tone of voice, plus the strategy that explains them. Branding is wider still, because it includes everything that shapes how people perceive your business, such as your service, your reviews, and your advertising. We design the identity and plan for the rest, so every touchpoint has a clear standard to follow. ",
            },
            {
                id: "ui-ux-2",
                question: "How long does a brand identity project take? ",
                answer: "A brand identity project, from strategy through to guidelines, typically takes 4 to 6 weeks. A brand strategy phase on its own typically takes 2 to 4 weeks, a rebrand of an established business 6 to 10 weeks, and packaging for a product line 4 to 8 weeks. We give you a specific timeline in your proposal, after discovery. ",
            },
            {
                id: "ui-ux-3",
                question: " How much does brand identity design cost? ",
                answer: "The cost depends on five things: how much strategy and research the project needs, the number of applications such as packaging, collateral, and signage, the number of creative directions and feedback rounds, whether guidelines and templates are included, and the timeline. A logo and basic visual identity costs far less than a full strategy, identity, and rollout. After discovery you receive a written proposal listing deliverables, milestones, and price, so the scope is clear before any design begins. ",
            },
            {
                id: "ui-ux-4",
                question: "Which engagement model is right for a brand project? ",
                answer: "We offer three: a fixed-scope brand project for a clear need, a phased brand build for new brands and full rebrands, and a brand retainer for ongoing materials and upkeep. A fixed scope gives the most cost certainty, a phased build gives the most flexibility, and a retainer suits businesses that produce new brand materials every month. We recommend one after the discovery call, based on how much of your brand already exists. ",
            },
            {
                id: "ui-ux-5",
                question: "What will I receive at the end of a brand identity project? ",
                answer: "Most projects include a brand strategy document, a logo suite, colour and typography specifications, imagery and graphic direction, tone of voice principles, brand guidelines, and editable source files. Depending on scope, they also include applications such as stationery, presentation and social templates, packaging, and print materials. Your proposal lists every deliverable before work begins. ",
            },
            {
                id: "ui-ux-6",
                question: "Do I own the brand and the files when the project is finished? ",
                answer: "Yes. Once the project is paid in full, you own the final identity: the logo, the artwork, and the original editable files. Fonts and stock images keep their own licences, and we tell you which licences you need before delivery. Because each identity is designed for one business, it is not reused for another client. ",
            },
            {
                id: "ui-ux-7",
                question: "Do you help with trademark registration? ",
                answer: "We design original identities and recommend a trademark search before you launch, so you know the name and logo are available to use and protect. We are not a law firm, so registration and legal advice are handled by a trademark attorney. We can work with your attorney and prepare the final artwork in the formats they need. ",
            },
            {
                id: "ui-ux-8",
                question: " Do I need a rebrand or just a refresh? ",
                answer: "A refresh updates the look of an identity that still fits your business, for example by modernising the logo, palette, or typography while keeping what people recognise. A rebrand changes more, such as the positioning, the name, or the whole identity, because the business itself has changed. You usually need a rebrand if you have changed what you sell or who you sell to, merged with another business, or find that your brand no longer reflects your quality. If customers still recognise and trust your brand, a refresh is often enough. We start with a brand audit, so the decision rests on evidence. ",
            },
            {
                id: "ui-ux-9",
                question: "How many logo concepts and revisions are included? ",
                answer: "Most projects include two to three creative directions, and structured rounds of feedback on the direction you choose, typically two. The exact numbers are set out in your proposal. We keep the number of directions focused on purpose: a few well-developed ideas, built on your strategy, work better than many unfocused ones. ",
            },
            {
                id: "ui-ux-10",
                question: "Do you use AI to create logos and brand identities? ",
                answer: "Our identities are designed by our team, not generated by AI. We may use AI tools for tasks such as organising research notes or summarising findings, and senior designers make every creative decision. This matters because an identity needs to be original to your business, and AI-generated images can raise unresolved questions about originality and ownership. ",
            },
            {
                id: "ui-ux-11",
                question: "Can you work with our existing brand instead of creating a new one? ",
                answer: "Yes. If your identity is sound but incomplete, we can extend it by building guidelines, templates, packaging, collateral, or print materials that apply your existing brand consistently. We begin with a short audit of what exists. If parts of it work against you, we say so and recommend what to keep and what to change. ",
            },
            {
                id: "ui-ux-12",
                question: "I am not sure exactly what I need. Where do I start? ",
                answer: "Book a discovery call. In a 30-minute conversation we can usually tell whether you need a new identity, a refresh, guidelines, or help with applications such as packaging or print. The call is free, there is no obligation, and you will leave with a clear view of the right starting point. ",
            },
        ],
    },
};