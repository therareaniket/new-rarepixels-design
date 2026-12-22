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

export const uiUxDesignService: ServicePageData = {
    slug: "ui-ux-design",
    seo: {
        title: "UI/UX Design Services",
        description: "Experience strategy, interface design, interaction design, design systems, and product design.",
    },

    hero: {
        title: "Interfaces That Feel Right. Experiences That Work.",
        description: "Experience strategy, interface design, interaction design, design systems, and product design, covering the disciplines needed to build digital products people choose to use.",
        watermarkText: "UX/UI Design",
        backgroundColor: "#FFFFFF",
        headingColor: "#111111",
        textColor: "#4A4A4A",
        watermarkColor: "#E7F3FF",
        backgroundSvg: (
            <svg viewBox="0 0 1440 700" fill="none" className="w-full h-full">
                {/* Paste your services-detail-hero-bg.svg paths here */}
            </svg>
        ),
        artboardSvg: (
            <svg className="w-[100%] h-[100%] object-contain ui-ux-svg" viewBox="0 0 536 356" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19.7921 320.742C7.40225 299.292 126.191 213.646 248.202 143.236C370.212 72.8249 503.812 12.8208 516.202 34.2709C528.591 55.721 409.803 141.367 287.792 211.777C165.782 282.188 32.182 342.192 19.7921 320.742ZM513.991 35.5463C505.048 20.0628 396.628 60.526 249.478 145.445C183.519 183.508 123.515 222.725 80.5029 255.897C39.2566 287.708 17.3824 311.469 22.0022 319.467C30.9457 334.95 139.365 294.487 286.516 209.568C352.475 171.505 412.478 132.288 455.491 99.1161C496.737 67.3053 518.611 43.5445 513.991 35.5463Z" fill="#B0D6FF" />
                <path d="M33.9423 312.578C25.4602 297.894 57.4908 266.549 85.8501 242.833C125.471 209.711 181.586 171.687 243.874 135.741C306.162 99.7959 367.174 70.228 415.671 52.4972C450.394 39.7968 493.567 27.7425 502.054 42.4371C510.542 57.1316 478.506 88.4664 450.147 112.183C410.526 145.304 354.411 183.328 292.123 219.274C229.835 255.219 168.823 284.787 120.325 302.518C85.603 315.219 42.4301 327.273 33.9423 312.578ZM499.844 43.7125C497.081 38.9294 483.428 30.4374 416.546 54.8986C368.178 72.5808 307.309 102.079 245.14 137.956C182.97 173.834 126.978 211.774 87.474 244.801C32.8391 290.466 33.37 306.531 36.1328 311.314C38.8956 316.097 52.549 324.589 119.431 300.128C167.799 282.446 228.668 252.948 290.837 217.07C353.007 181.193 408.989 143.259 448.503 110.225C503.138 64.5604 502.607 48.4956 499.844 43.7125Z" fill="#B0D6FF" />
                <path d="M48.0927 304.413C40.334 290.98 56.1962 265.193 92.7537 231.801C128.891 198.797 181.027 162.016 239.546 128.246C298.065 94.4754 356 67.7348 402.664 52.9558C449.874 38.0063 480.148 37.1694 487.907 50.6016C495.666 64.0338 479.809 89.8317 443.246 123.213C407.109 156.218 354.973 192.998 296.454 226.768C237.935 260.539 179.999 287.28 133.336 302.059C86.1255 317.008 55.8513 317.845 48.0927 304.413ZM485.707 51.8714C478.711 39.7607 448.729 41.034 403.442 55.3733C356.943 70.0964 299.197 96.7543 240.826 130.439C182.455 164.124 130.485 200.783 94.479 233.672C59.4119 265.704 43.3018 291.017 50.3028 303.137C57.3038 315.258 87.2806 313.975 132.577 299.63C179.076 284.906 236.822 258.248 295.193 224.563C353.564 190.878 405.535 154.22 441.54 121.331C476.608 89.2991 492.708 63.9919 485.707 51.8714Z" fill="#B0D6FF" />
                <path d="M62.2311 296.254C53.3275 280.839 66.6174 254.037 99.6455 220.776C132.308 187.883 180.447 152.358 235.216 120.751C289.986 89.1442 344.829 65.2268 389.665 53.4095C434.997 41.4501 464.87 43.3568 473.768 58.7614C482.666 74.1661 469.381 100.978 436.353 134.239C403.691 167.132 355.552 202.657 300.783 234.264C246.013 265.871 191.17 289.788 146.334 301.606C101.001 313.565 71.1291 311.658 62.2311 296.254ZM471.558 60.0369C463.406 45.9242 433.797 44.4046 390.313 55.8755C345.699 67.6438 291.064 91.4672 236.492 122.96C181.92 154.453 133.961 189.835 101.458 222.57C69.7777 254.475 56.2896 280.866 64.4413 294.978C72.5929 309.091 102.202 310.61 145.691 299.149C190.315 287.375 244.94 263.558 299.513 232.065C354.085 200.572 402.043 165.19 434.547 132.455C466.227 100.55 479.715 74.1594 471.558 60.0369Z" fill="#B0D6FF" />
                <path d="M76.3811 288.088C66.3439 270.711 77.0559 242.885 106.539 209.75C135.721 176.959 179.878 142.693 230.888 113.255C281.899 83.818 333.665 62.7277 376.667 53.8622C420.118 44.9085 449.583 49.5489 459.62 66.9259C469.658 84.303 458.946 112.129 429.462 145.265C400.28 178.056 356.124 212.321 305.113 241.759C254.103 271.196 202.336 292.286 159.334 301.152C115.883 310.106 86.4183 305.465 76.3811 288.088ZM457.41 68.2013C447.966 51.85 419.471 47.6362 377.175 56.3574C334.43 65.1666 282.932 86.1539 232.159 115.455C181.385 144.755 137.452 178.84 108.447 211.436C79.7431 243.688 69.1407 270.452 78.5912 286.813C88.0417 303.174 116.531 307.378 158.827 298.657C201.572 289.848 253.07 268.86 303.843 239.559C354.617 210.259 398.549 176.175 427.554 143.578C456.258 111.326 466.861 84.5626 457.41 68.2013Z" fill="#B0D6FF" />
                <path d="M90.5315 279.924C79.355 260.574 87.4849 231.74 113.439 198.735C139.141 166.045 179.319 133.023 226.56 105.761C273.802 78.4984 322.502 60.2301 363.676 54.3262C405.249 48.3627 434.297 55.7422 445.473 75.0916C456.65 94.4411 448.52 123.275 422.566 156.281C396.864 188.97 356.686 221.992 309.444 249.255C262.203 276.517 213.503 294.785 172.329 300.689C130.755 306.653 101.708 299.273 90.5315 279.924ZM443.263 76.3671C421.115 38.0231 324.464 52.194 227.821 107.966C131.177 163.737 70.5682 240.306 92.7219 278.66C114.876 317.014 211.521 302.833 308.164 247.061C404.808 191.289 465.417 114.721 443.263 76.3671Z" fill="#B0D6FF" />
                <path d="M104.668 271.763C92.3519 250.441 97.9154 220.603 120.314 187.729C142.531 155.131 178.721 123.359 222.223 98.2543C265.725 73.1499 311.339 57.7146 350.7 54.7766C390.376 51.8145 419.016 61.9277 431.332 83.2496C443.648 104.572 438.084 134.41 415.685 167.284C393.469 199.881 357.279 231.654 313.777 256.758C270.275 281.863 224.661 297.298 185.3 300.236C145.624 303.198 116.984 293.085 104.668 271.763ZM429.122 84.5251C404.587 42.0489 312.338 49.1958 223.499 100.464C134.66 151.731 82.3374 228.002 106.878 270.488C131.418 312.974 223.662 305.817 312.501 254.549C401.34 203.281 453.662 127.011 429.122 84.5251Z" fill="#B0D6FF" />
                <path d="M118.82 263.598C105.371 240.313 108.352 209.467 127.217 176.739C145.948 144.233 178.16 113.704 217.903 90.7689C257.645 67.8339 300.208 55.2245 337.731 55.2539C375.52 55.2877 403.737 68.1301 417.187 91.4145C430.636 114.699 427.655 145.546 408.789 178.274C390.059 210.78 357.847 241.308 318.104 264.243C278.361 287.178 235.799 299.788 198.275 299.759C160.486 299.725 132.269 286.882 118.82 263.598ZM414.976 92.6899C388.055 46.0816 300.217 46.1985 219.173 92.9681C138.129 139.738 94.1028 215.704 121.03 262.322C147.957 308.941 235.789 308.814 316.834 262.044C397.878 215.275 441.904 139.308 414.976 92.6899Z" fill="#B0D6FF" />
                <path d="M132.96 255.432C102.945 203.469 139.106 126.229 213.559 83.2631C288.013 40.2969 373.015 47.6154 403.029 99.5789C433.044 151.542 396.884 228.782 322.431 271.748C247.977 314.714 162.975 307.396 132.96 255.432ZM400.819 100.854C371.505 50.1038 288.075 43.2064 214.835 85.4722C141.595 127.738 105.856 203.406 135.17 254.157C164.485 304.907 247.915 311.805 321.155 269.539C394.395 227.273 430.134 151.605 400.819 100.854Z" fill="#B0D6FF" />
                <path d="M147.111 247.269C114.709 191.173 142.573 114.238 209.231 75.7698C275.89 37.3019 356.481 51.6501 388.882 107.746C421.284 163.842 393.42 240.777 326.761 279.245C260.103 317.713 179.512 303.365 147.111 247.269ZM386.682 109.016C354.981 54.1329 275.953 40.2113 210.507 77.9789C145.062 115.747 117.61 191.117 149.311 245.999C181.012 300.882 260.04 314.803 325.485 277.036C390.931 239.268 418.383 163.898 386.682 109.016Z" fill="#B0D6FF" />
                <path d="M161.249 239.111C126.46 178.883 146.037 102.245 204.902 68.2756C263.766 34.3058 339.954 55.6782 374.743 115.906C409.531 176.134 389.955 252.771 331.09 286.741C272.226 320.711 196.037 299.339 161.249 239.111ZM372.533 117.182C338.445 58.1667 263.818 37.2209 206.178 70.4847C148.537 103.748 129.371 178.82 163.459 237.835C197.547 296.85 272.173 317.796 329.814 284.532C387.455 251.268 406.621 176.196 372.533 117.182Z" fill="#B0D6FF" />
                <path d="M175.399 230.945C138.224 166.585 149.514 90.2454 200.574 60.7795C251.633 31.3136 323.42 59.7102 360.596 124.07C397.771 188.431 386.481 264.77 335.421 294.236C284.361 323.702 212.574 295.305 175.399 230.945ZM358.386 125.346C321.911 62.1987 251.686 34.229 201.85 62.9888C152.014 91.7487 141.135 166.522 177.609 229.669C214.084 292.817 284.309 320.787 334.145 292.027C383.982 263.267 394.86 188.493 358.386 125.346Z" fill="#B0D6FF" />
                <path d="M189.549 222.78C149.987 154.287 152.991 78.2464 196.246 53.2844C239.501 28.3223 306.886 63.743 346.448 132.235C386.01 200.728 383.007 276.769 339.752 301.731C296.497 326.693 229.111 291.272 189.549 222.78ZM344.248 133.505C305.386 66.2258 239.563 31.2318 197.522 55.4935C155.48 79.7552 152.888 154.231 191.75 221.51C230.611 288.789 296.434 323.783 338.476 299.522C380.517 275.26 383.109 200.785 344.248 133.505Z" fill="#B0D6FF" />
                <path d="M203.684 214.62C183.439 179.57 171.006 142.786 168.676 111.034C166.331 78.961 174.577 55.793 191.902 45.7946C209.228 35.7961 233.434 40.2368 260.04 58.3085C286.381 76.1921 312.04 105.356 332.286 140.406C352.531 175.456 364.964 212.24 367.294 243.992C369.639 276.065 361.393 299.233 344.067 309.232C326.741 319.23 302.536 314.789 275.929 296.718C249.589 278.834 223.929 249.67 203.684 214.62ZM330.095 141.67C288.847 70.2584 227.435 28.2345 193.188 47.998C158.941 67.7615 164.646 141.933 205.894 213.345C247.142 284.756 308.554 326.78 342.801 307.017C377.048 287.253 371.344 213.082 330.095 141.67Z" fill="#B0D6FF" />
                <path d="M217.838 206.455C196.459 169.443 181.471 131.674 175.65 100.096C169.741 68.0937 173.982 46.1458 187.588 38.2939C201.194 30.4421 222.331 37.7453 247.104 58.8606C271.544 79.6949 296.783 111.547 318.162 148.56C339.541 185.572 354.528 223.341 360.35 254.919C366.258 286.921 362.018 308.869 348.411 316.721C334.805 324.573 313.669 317.27 288.896 296.154C264.456 275.32 239.217 243.468 217.838 206.455ZM315.952 149.835C294.715 113.069 269.673 81.4448 245.449 60.8016C221.558 40.4395 201.464 33.2319 188.864 40.503C176.264 47.7741 172.462 68.7724 178.159 99.634C183.932 130.925 198.811 168.414 220.048 205.18C241.284 241.946 266.326 273.57 290.55 294.213C314.441 314.576 334.536 321.783 347.135 314.512C359.735 307.241 363.538 286.243 357.841 255.381C352.067 224.09 337.188 186.601 315.952 149.835Z" fill="#B0D6FF" />
                <path d="M231.988 198.291C184.468 116.022 163.063 42.4552 183.26 30.7998C203.457 19.1444 256.494 74.4562 304.014 156.726C351.535 238.996 372.939 312.562 352.742 324.217C332.545 335.873 279.508 280.561 231.988 198.291ZM301.804 158.001C279.389 119.194 254.702 84.8136 232.289 61.1792C210.569 38.2889 193.164 28.0169 184.531 32.999C175.897 37.9812 176.085 58.1891 185.067 88.4302C194.332 119.639 211.783 158.209 234.198 197.016C256.614 235.823 281.306 270.214 303.714 293.838C325.434 316.728 342.839 327 351.472 322.018C360.105 317.036 359.918 296.828 350.935 266.587C341.67 235.378 324.22 196.809 301.804 158.001Z" fill="#B0D6FF" />
                <path d="M246.131 190.125C222.479 149.177 202.406 109.438 189.603 78.2071C176.176 45.4418 172.58 26.9639 178.925 23.3027C185.269 19.6415 199.475 31.983 221.156 59.998C241.814 86.6969 266.213 123.952 289.86 164.889C313.506 205.827 333.584 245.575 346.388 276.807C359.814 309.572 363.41 328.05 357.066 331.711C350.721 335.372 336.515 323.031 314.834 295.016C294.177 268.317 269.777 231.062 246.131 190.125ZM287.659 166.159C264.064 125.31 239.727 88.1639 219.146 61.5523C196.066 31.7285 183.901 23.3768 180.211 25.5063C176.521 27.6358 177.664 42.3476 191.974 77.2333C204.73 108.36 224.756 147.995 248.351 188.843C271.946 229.692 296.283 266.839 316.864 293.45C339.945 323.274 352.109 331.626 355.799 329.496C359.49 327.367 358.346 312.655 344.036 277.769C331.28 246.642 311.254 207.008 287.659 166.159Z" fill="#B0D6FF" />
            </svg>

        ),
    },

    multidescription: {
        section1Title: "Experiences That Just Make Sense ",
        section1Description1: "Good UI/UX starts with understanding people, not choosing colours or arranging screens. We study how your users think, what they expect and where they struggle, then turn those insights into digital experiences that work for both your audience and your business.",
        section1Description2: "Because an interface shouldn't just look impressive in a presentation. It should feel effortless in everyday use. From navigation and interactions to the smallest design details, we make every decision count, creating experiences people can understand, enjoy and keep coming back to.",
        section2Title: "What Makes People Stay, Explore and Come Back?",
        section2Description1: "A digital product is more than what people see on the screen. It's how easily they find information, move between pages, complete tasks and get things done. UI shapes the visual experience, while UX makes sure everything works the way people expect.",
        section2Description2: "When both come together, using your website or product feels natural. People find what they need, take action without confusion and enjoy the experience along the way. When they don't, even the best-looking design can leave users frustrated and ready to move on.",
        section2Description3: "At RarePixels, we bring research, strategy and visual design together from the start. We don't treat UI and UX as separate tasks. We make sure every decision has a purpose, every interaction feels right and the final experience works for both your users and your business.",
    },

    subServices: {
        sectionBgColor: "#061651",
        titleColor: "#ffffff",
        title: "Seven Disciplines. One Connected Design Approach.",
        description: "From understanding your users to refining every detail, each discipline plays a role in creating digital experiences that look right, work smoothly and serve a clear purpose.",
        cards: [
            {
                id: "experience-strategy",
                title: " Experience Strategy & Research",
                titleColor: "#000000",
                description: "Before we design anything, we need to understand who we're designing for. We study user behaviour, business goals, audience needs and existing challenges to find the right direction. Because better design decisions start with better questions.",
                bgColor: "#D3E9FF",
                variant: "chevron-left",
            },

            {
                id: "website-design",
                title: "Website Design",
                titleColor: "#000000",
                description: "Your website should do more than make a good first impression. We create purposeful layouts, clear navigation and engaging visual experiences that help visitors find what they need and take the next step.",
                bgColor: "#ffffff",
                variant: "card-tr",
            },

            {
                id: "product-design",
                title: "Product & App Design",
                titleColor: "#000000",
                description: "From the first idea to the final screen, we design digital products around the people who use them. Whether it's a web application, mobile app or complex platform, every feature and interaction has a reason to be there.",
                bgColor: "#B0D6FF",
                variant: "card-ml",
            },

            {
                id: "proro-validation",
                title: "Prototype & Validation",
                titleColor: "#000000",
                description: "An idea might look great on paper, but does it work in practice? We turn concepts into interactive prototypes, test them with real users and identify what needs improvement before development begins.",
                bgColor: "#ffffff",
                variant: "card-midc",
            },

            {
                id: "design-system",
                title: "Design Systems",
                titleColor: "#000000",
                description: "Consistency shouldn't depend on who is designing the next screen. We build organised design systems with reusable components, visual guidelines and interaction patterns that keep products consistent and easier to scale.",
                bgColor: "#B0D6FF",
                variant: "card-mr",
            },

            {
                id: "interface-design",
                title: "Interface Design",
                titleColor: "#000000",
                description: "Every screen has a job to do. We bring together typography, colours, layouts and visual elements to create clear, engaging experiences that feel intuitive and stay consistent with your brand.",
                bgColor: "#ffffff",
                variant: "card-bl",
            },

            {
                id: "interaction-design",
                title: "Interaction & Motion Design",
                titleColor: "#000000",
                description: "The little things make a big difference. From subtle transitions to meaningful animations, we use motion to guide attention, provide feedback and make digital experiences feel more responsive and alive.",
                bgColor: "#D3E9FF",
                variant: "chevron-right",
            },
        ]
    },

    servicesBuildFor: {
        title: "Who We Build UI/UX For",
        description: "Not every business needs the same digital experience. Whether you're starting something new, fixing what's not working or preparing to grow, we design around where you are and what you need next.",
        titleColor: "#000",
        descriptionColor: "#000",

        cards: [
            {
                bgColor: "#E7F3FF",
                id: "launching-product",
                title: "Launching a New Product",
                titleColor: "#000",
                description: "Have an idea ready to take shape? We help turn early concepts into well-planned digital products, building the right foundation through research, strategy and thoughtful design.",
                textColor: "#000",
            },
            {
                bgColor: "#D3E9FF",
                id: "underperformin-product",
                title: "Underperforming Product",
                titleColor: "#000",
                description: "Getting visitors but not enough action? If users are dropping off, struggling to navigate or missing important features, we help identify what's going wrong and make the experience work better.",
                textColor: "#000",
            },
            {
                bgColor: "#B0D6FF",
                id: "product-teams",
                title: "Scale-ups and Product Teams",
                titleColor: "#000",
                description: "Growing faster than your product can keep up? We help bring structure to evolving products through scalable design systems, consistent experiences and design support that grows with your team.",
                textColor: "#000",
            },
            {
                bgColor: "#81B9FF",
                id: "rebuilding-website",
                title: "Rebuilding or Migrations Website",
                titleColor: "#000",
                description: "Outgrown your current digital experience? Whether you're redesigning, migrating platforms or rethinking your product, we help make the transition smoother without losing sight of what already works.",
                textColor: "#000",
            },
        ],

        lineHeightBgColor: "#E7F3FF",
        activeBtnBgColor: "#061651",
        activeBtnTextColor: "#fff",
        btnBgColor: "#FFFFFF",
        btnTextColor: "#000000",
        btnBorderColor: "#D3E9FF"
    },

    servicesProcess: {
        title: "Our UI/UX Design Process",
        description: "Good experiences don't happen by chance. We follow a clear, research-led process that takes your product from the first conversation to the final design handoff. Every stage has a purpose, and every decision moves the experience in the right direction.",
        titleColor: "#000",
        textColor: "#000",

        cards: [
            {
                id: "discovery-brief",
                numberText: "01",
                activeBgColor: "#061651",
                title: "Discovery & Brief",
                titleColor: "#000",
                activeTitleColor: "#fff",
                description1: "Understand the business before designing anything.",
                description2: "We discuss your business goals, audience, project requirements and challenges. This gives us a clear brief and a shared direction before the design work begins.",
                textColor: "#000",
                activeTextColor: "#fff",
            },

            {
                id: "user-strategy",
                numberText: "02",
                activeBgColor: "",
                bgColor: "#E7F3FF",
                title: "User Research & Strategy",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "Know your users. Design with purpose.",
                description2: "We explore user behaviour, expectations and pain points to understand what people need. These insights help shape a design strategy based on real users, not assumptions.",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "competitor-analysis",
                numberText: "03",
                activeBgColor: "",
                bgColor: "#E7F3FF",
                title: "Competitor Analysis",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "Learn what's working. Find room to do better.",
                description2: "We study competitors, industry trends and existing digital experiences to identify gaps, opportunities and ways to make your product stand out.",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "information-wireframes",
                numberText: "04",
                activeBgColor: "",
                bgColor: "#E7F3FF",
                title: "Information Architecture & Wireframes",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "Get the structure right before the visuals.",
                description2: "We organise content, map user journeys and create wireframes to establish how each page, feature and interaction will work before visual design begins.",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "mood-board-design",
                numberText: "05",
                activeBgColor: "",
                bgColor: "#E7F3FF",
                title: "Moodboard Design",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "Set the visual direction before bringing it to life.",
                description2: "We explore colours, typography, imagery and design references to establish a visual style that reflects your brand and creates a consistent direction.",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "ui-prototype",
                numberText: "06",
                activeBgColor: "",
                bgColor: "#E7F3FF",
                title: "UI Design & Prototyping",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "Turn ideas into experiences you can explore.",
                description2: "We transform wireframes into detailed screens and interactive prototypes, helping you see how the product will look, feel and respond before development starts.",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "testing-refinement",
                numberText: "07",
                activeBgColor: "",
                bgColor: "#E7F3FF",
                title: "Usability Testing & Refinement",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "Test with real users. Improve what matters.",
                description2: "We evaluate how easily users navigate and interact with the product, gather feedback and refine areas that need improvement to make the experience smoother.",
                activeTextColor: "",
                textColor: "#000",
            },

            {
                id: "design-qa",
                numberText: "08",
                activeBgColor: "",
                bgColor: "#E7F3FF",
                title: "Handoff & Design QA",
                activeTitleColor: "",
                titleColor: "#000",
                description1: "Keep the final build true to the design.",
                description2: "We prepare organised design files, reusable components and development specifications. We also review the implementation to ensure the finished product matches the approved experience.",
                activeTextColor: "",
                textColor: "#000",
            },
        ]
    },

    servicesTeamEngaged: {
        title: "Big Idea? We've Got Three Ways to Build It",
        description: "Every project has different needs. Whether you need a clearly defined design project, a step-by-step approach or ongoing creative support, we offer flexible ways to work together.",

        card1Title: "Fixed-Scope Project",
        card1Description: "Best when you know exactly what needs to be designed. We agree on the scope, timelines and deliverables upfront, so everyone knows what to expect before work begins.",

        card2Title: "Phased Delivery",
        card2Description: "Ideal for new products and larger redesigns. We break the project into manageable stages, allowing research, design and feedback to shape each phase before moving to the next.",

        card3Title: "Dedicated Design Team",
        card3Description: "Need design support beyond a single project? Work with a dedicated team that understands your product, supports ongoing improvements and keeps your design moving as your business grows.",

        tableTitle1: "Engagement model",
        tableTitle2: "Best for",
        tableTitle3: "Cost certainty",
        tableTitle4: "Flexibility",

        tableRow1Title1: "Fixed-Scope Project",
        tableRow1Description1: "Defined projects and redesigns",
        tableRow1Description2: "High",
        tableRow1Description3: "Scope changes require approval",

        tableRow2Title1: "Phased Delivery",
        tableRow2Description1: "New products and large projects",
        tableRow2Description2: "Medium",
        tableRow2Description3: "Priorities can evolve between phases",

        tableRow3Title1: "Dedicated Design Team",
        tableRow3Description1: "Ongoing design and product support",
        tableRow3Description2: "Predictable monthly cost",
        tableRow3Description3: "Priorities can change each month",

        bottomNote: "Not sure which approach fits? Let's understand your project and find a way of working that makes sense for your goals.",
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
        description:
            "We use industry-standard tools that your team can open and edit, so your design files stay usable without us. These are the tools we use most often.",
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
        description: "Answers to the most common questions helping you understand how we work, what we offer, and how we can support your next project.",
        initialVisibleCount: 5,
        items: [
            {
                id: "ui-ux-1",
                question: "What is the difference between UI design and UX design?",
                answer: "UX focuses on how people interact with your website or product, while UI focuses on its visual elements, such as layouts, colours, typography and components. Both work together to create experiences that look good and feel easy to use.",
            },
            {
                id: "ui-ux-2",
                question: "How do you approach a new UI/UX design project?",
                answer: "We start by understanding your business, goals, audience and project requirements. From research and competitor analysis to wireframes, visual design and testing, every stage follows a clear process to make sure the final experience serves a real purpose.",
            },
            {
                id: "ui-ux-3",
                question: " Can you redesign an existing website or application?",
                answer: "Absolutely. We evaluate your existing product, identify usability issues and understand what needs improvement. Whether it's a complete redesign or specific changes, we focus on making the experience more intuitive without losing what already works.",
            },
            {
                id: "ui-ux-4",
                question: "Do you conduct user research before starting the design?",
                answer: "Yes. Understanding your users is an important part of our process. We consider their behaviour, expectations, challenges and goals to make design decisions based on real needs rather than assumptions.",
            },
            {
                id: "ui-ux-5",
                question: "Do you provide mobile app and website UI/UX design?",
                answer: "Yes. We design experiences for websites, mobile applications, web applications, dashboards and digital products. Each design is planned around its users, functionality and the devices they use.",
            },
            {
                id: "ui-ux-6",
                question: "Will I get to review the designs before development begins?",
                answer: "Of course. We share design concepts, wireframes and interactive prototypes at relevant stages. Your feedback helps us refine the experience and align the final designs with your expectations before development begins.",
            },
            {
                id: "ui-ux-7",
                question: "Do you provide developer-ready design files?",
                answer: "Yes. We prepare organised design files, reusable components, design systems and relevant specifications to help developers understand and implement the approved designs accurately.",
            },
            {
                id: "ui-ux-8    ",
                question: " How long does a UI/UX design project take?",
                answer: "It depends on the project's scope, complexity, number of screens and research requirements. A focused website redesign may take less time than a complete digital product. Once we understand your requirements, we establish a realistic timeline and milestones.",
            },
        ],
    },
};