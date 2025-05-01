// import { ArrowRight, MoveRight } from 'lucide-react';
// import Image from 'next/image'
// const works = [
//     {
//         link: 'https://dribbble.com/shots/25895333-Case-Study-VIBEZ',
//         name: 'Vibez',
//         mobileWidth: 'w-[624x]',
//         mobileHeight: 'h-[490px]',
//         desktopWidth: 'sm:w-[802px]',
//         desktopHeight: 'sm:h-[490px]',
//         category: "Mobile App",
//         title: "VIBEZ - Smart event finder app",
//         description: (
//             <>
//                 <span className="text-[#E3E4E6]">Vibez</span> is a mobile app that helps users discover and attend
//                 parties or events that match their mood.
//                 <span className="text-[#E3E4E6]"> With advanced filters, personalized recommendations, category-based ratings.</span>
//             </>
//         )
//     },
//     {
//         link: 'https://dribbble.com/shots/25930641-KARMA-Job-Finding-Website',
//         name: 'Karma',
//         mobileWidth: 'w-[653px]',
//         mobileHeight: 'h-[489px]',
//         desktopWidth: 'sm:w-[653px]',
//         desktopHeight: 'sm:h-[489px]',
//         category: "Website Design",
//         title: "KARMA - job seeking website",
//         description: "A modern job platform connecting seekers and employers with intuitive dashboards, streamlined hiring tools, and a seamless user experience."

//     },
//     {
//         link: 'https://dribbble.com/shots/25935811-Tempo-Time-Tracking-App',
//         name: 'Tempo',
//         mobileWidth: 'w-[664px]',
//         mobileHeight: 'h-[490px]',
//         desktopWidth: 'sm:w-[664px]',
//         desktopHeight: 'sm:h-[490px]',
//         category: "Mobile App",
//         title: "TEMPO - Time Tracking Mobile App",
//         description: "A platform that connects customers with local service providers. Users can search, book, and rate services, while providers manage profiles, bookings, and earnings seamlessly."
//     },
//     {
//         name: 'Odaboo',
//         mobileWidth: 'w-[624px]',
//         mobileHeight: 'h-[490px]',
//         desktopWidth: 'sm:w-[802px]',
//         desktopHeight: 'sm:h-[490px]',
//         category: "Website Design",
//         title: "ODABOO - service providers website",
//         description: "A modern job platform connecting seekers and employers with intuitive dashboards, streamlined hiring tools, and a seamless user experience."
//     }
// ];
// const SelectedWorks = () => {
//     return (
//         <section id="work" className="flex flex-col items-start gap-5 mb-16 iphone:mb-44 ">
//             <h3 className="text-[#BBB0B0] text-lg iphone:text-3xl xl:text-[40px] mb-10 iphone:mb-20">Selected <span className="text-white">Works</span></h3>
//             <div className="flex flex-col gap-16 iphone:gap-24">


//                 {works.map((item, index) => (
//                     <div key={index} className="flex flex-col gap-4 lg:gap-8 iphone:flex-row iphone:even:flex-row-reverse items-center justify-around">
//                         <div className="iphone:w-[50%]  lg:w-[40%] max-w-[802px] ">
//                             {/* lg:h-[490px] sm:h-96 */}
//                             {/* w-full h-full sm:w-[460px] lg:w-[664px] xl:w-[802px]  shrink-0 2*/}
//                             <Image

//                                 src={`/selected_works/${item.name}.png`}
//                                 alt={item.name}
//                                 width={802}
//                                 height={490}
//                                 placeholder="blur"
//                                 blurDataURL="Anika Alam Oyishi's Image"
//                                 className="object-contain w-full h-full hover:scale-105 transition-all duration-150 delay-150" />
//                             {/* sm:min-w-[624px] min-w-[300px] */}
//                         </div>
//                         {/* sm:min-h-[490px] min-h-[235px] */}
//                         <div className="flex flex-col items-start justify-between iphone:w-[50%] h-full py-4 gap-3 lg:gap-8 ">
//                             <h4 className="text-[#E3E4E6] text-[12px] sm:text-base leading-normal font-semibold">{item.title.toUpperCase()}</h4>
//                             <p className="text-[#BBB0B0] text-sm sm:text-xl xl:text-[32px] leading-normal font-light">{item.description}
//                             </p>
//                             <span className="text-[#E3E4E6] text-[12px] sm:text-lg leading-normal font-light">{item.category}</span>
//                             <button className="flex items-center gap-1.5 self-center iphone:self-start px-5 py-2 iphone:px-7 iphone:py-2 bg-[#FF6B35] text-[10px] font-semibold leading-normal text-white">{item.link ? "CASE STUDY" : "Coming Soon"} <ArrowRight className="w-[13px] h-[13px] iphone:w-[24px] iphone:h-[24px]" /></button>
//                         </div>
//                     </div>

//                 ))}
//             </div>
//         </section>

//     )
// }

// export default SelectedWorks

"use client";

import { useState, useEffect } from 'react';
import { ArrowRight, MousePointerClick } from 'lucide-react';
import Image from 'next/image';

const works = [
    {
        link: 'https://dribbble.com/shots/25895333-Case-Study-VIBEZ',
        name: 'Vibez',
        mobileWidth: 'w-[624x]',
        mobileHeight: 'h-[490px]',
        desktopWidth: 'sm:w-[802px]',
        desktopHeight: 'sm:h-[490px]',
        category: "Mobile App",
        title: "VIBEZ - Smart event finder app",
        description: (
            <>
                <span className="text-[#E3E4E6]">Vibez</span> is a mobile app that helps users discover and attend
                parties or events that match their mood.
                <span className="text-[#E3E4E6]"> With advanced filters, personalized recommendations, category-based ratings.</span>
            </>
        )
    },
    {
        link: 'https://dribbble.com/shots/25930641-KARMA-Job-Finding-Website',
        name: 'Karma',
        mobileWidth: 'w-[653px]',
        mobileHeight: 'h-[489px]',
        desktopWidth: 'sm:w-[653px]',
        desktopHeight: 'sm:h-[489px]',
        category: "Website Design",
        title: "KARMA - job seeking website",
        description: "A modern job platform connecting seekers and employers with intuitive dashboards, streamlined hiring tools, and a seamless user experience."

    },
    {
        link: 'https://dribbble.com/shots/25935811-Tempo-Time-Tracking-App',
        name: 'Tempo',
        mobileWidth: 'w-[664px]',
        mobileHeight: 'h-[490px]',
        desktopWidth: 'sm:w-[664px]',
        desktopHeight: 'sm:h-[490px]',
        category: "Mobile App",
        title: "TEMPO - Time Tracking Mobile App",
        description: "A platform that connects customers with local service providers. Users can search, book, and rate services, while providers manage profiles, bookings, and earnings seamlessly."
    },
    {
        name: 'Odaboo',
        mobileWidth: 'w-[624px]',
        mobileHeight: 'h-[490px]',
        desktopWidth: 'sm:w-[802px]',
        desktopHeight: 'sm:h-[490px]',
        category: "Website Design",
        title: "ODABOO - service providers website",
        description: "A modern job platform connecting seekers and employers with intuitive dashboards, streamlined hiring tools, and a seamless user experience."
    }
];

const SelectedWorks = () => {
    const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [hoveredImage, setHoveredImage] = useState(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setCursorPosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <section id="work" className="flex flex-col items-start gap-5 mb-16 iphone:mb-44 relative">
            <h3 className="text-[#BBB0B0] text-lg iphone:text-3xl xl:text-[40px] mb-10 iphone:mb-20">
                Selected <span className="text-white">Works</span>
            </h3>

            {/* Custom cursor that shows when hovering over images */}
            {isHovering && (
                <div
                    className="fixed pointer-events-none z-50 transition-opacity duration-300"
                    style={{
                        left: `${cursorPosition.x}px`,
                        top: `${cursorPosition.y}px`,
                        transform: 'translate(-50%, -50%)',
                    }}
                >
                    <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-[#FF6B35] flex items-center justify-center">
                            <MousePointerClick className="text-white w-6 h-6" />
                        </div>
                        <span className="absolute left-full ml-2 bg-[#FF6B35] text-white text-xs font-medium px-2 py-1 rounded whitespace-nowrap">
                            View case study
                        </span>
                    </div>
                </div>
            )}

            <div className="flex flex-col gap-16 iphone:gap-24">
                {works.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col gap-4 lg:gap-8 iphone:flex-row iphone:even:flex-row-reverse items-center justify-around"
                    >
                        <div
                            className="iphone:w-[50%] lg:w-[40%] max-w-[802px] relative cursor-none"
                            onMouseEnter={() => {
                                setIsHovering(true);
                                setHoveredImage(index);
                            }}
                            onMouseLeave={() => {
                                setIsHovering(false);
                                setHoveredImage(null);
                            }}
                        >
                            <Image
                                src={`/selected_works/${item.name}.png`}
                                alt={item.name}
                                width={802}
                                height={490}
                                placeholder="blur"
                                blurDataURL="Anika Alam Oyishi's Image"
                                className={`object-contain w-full h-full transition-all duration-300 ${hoveredImage === index ? 'scale-105' : 'scale-100'
                                    }`}
                            />
                        </div>

                        <div className="flex flex-col items-start justify-between iphone:w-[50%] h-full py-4 gap-3 lg:gap-8">
                            <h4 className="text-[#E3E4E6] text-[12px] sm:text-base leading-normal font-semibold">
                                {item.title.toUpperCase()}
                            </h4>
                            <p className="text-[#BBB0B0] text-sm sm:text-xl xl:text-[32px] leading-normal font-light">
                                {item.description}
                            </p>
                            <span className="text-[#E3E4E6] text-[12px] sm:text-lg leading-normal font-light">
                                {item.category}
                            </span>
                            <button className="flex items-center gap-1.5 self-center iphone:self-start px-5 py-2 iphone:px-7 iphone:py-2 bg-[#FF6B35] text-[10px] font-semibold leading-normal text-white">
                                {item.link ? "CASE STUDY" : "Coming Soon"}
                                <ArrowRight className="w-[13px] h-[13px] iphone:w-[24px] iphone:h-[24px]" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SelectedWorks;