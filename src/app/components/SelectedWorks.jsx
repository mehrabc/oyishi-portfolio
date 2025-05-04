'use client';

import { useState } from 'react';
import { AnimatePresence, motion, spring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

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

export default function SelectedWorks() {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <>
            <div className="flex flex-col gap-24 relative z-10">
                {works.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col iphone:flex-row iphone:even:flex-row-reverse items-center justify-around gap-6"
                    >
                        <motion.div
                            layoutId={`image-${index}`}
                            layout
                            className="iphone:w-[50%] lg:w-[40%] max-w-[802px] cursor-pointer"
                            onClick={() => setActiveIndex(index)}
                        >
                            <Image
                                src={`/selected_works/${item.name}.png`}
                                alt={item.name}
                                width={802}
                                height={490}
                                className="object-contain w-full h-full rounded-xl transition-all duration-1000 ease-in-out hover:rotate-x-[50deg] hover:rotate-z-[10deg] hover:scale-95  xl:hover:scale-[85%]
//       cursor-pointer active:scale-75"
                            />
                        </motion.div>

                        <div className="flex flex-col items-start justify-between iphone:w-[50%] gap-4">
                            <h4 className="text-[#E3E4E6] text-sm sm:text-lg font-semibold">{item.title}</h4>
                            <p className="text-[#BBB0B0] text-sm sm:text-xl">{item.description}</p>
                            <span className="text-[#E3E4E6] text-sm">{item.category}</span>
                            <Link
                                href={item.link || "#"}
                                rel="noopener noreferrer" target="_blank"
                                className="bg-[#FF6B35] text-white px-6 py-2 rounded text-xs hover:scale-105 transition"
                            >
                                {item.link ? "CASE STUDY" : "COMING SOON"} <ArrowRight className="inline ml-2" size={14} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {/* POP OUT MODAL */}
            <AnimatePresence>
                {activeIndex !== null && (
                    <motion.div
                        layout
                        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
                        onClick={() => setActiveIndex(null)}
                        initial={{
                            opacity: 0, rotateX: "50deg",
                            rotateZ: "10deg",
                            scale: 0.8
                        }}
                        animate={{
                            opacity: 1, rotateX: "0deg",
                            rotateZ: "0deg",
                            scale: 1
                        }}

                        transition={{ delay: 0.2, ease: "circInOut" }}
                        exit={{ opacity: 0, y: 120 }}
                    >
                        <motion.div
                            layoutId={`image-${activeIndex}`}

                            className="relative max-w-4xl w-full mx-4 rounded-xl overflow-hidden shadow-lg"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative">


                                <Image
                                    src={`/selected_works/${works[activeIndex].name}.png`}
                                    alt={works[activeIndex].name}
                                    width={1000}
                                    height={600}
                                    className="w-full h-auto object-cover transform-gpu"
                                />
                                <Link
                                    href={works[activeIndex].link || "#"} rel="noopener noreferrer" target="_blank"
                                    className="absolute right-1/2 bottom-1/2 translate-1/2 bg-[#FF6B35]/70 hover:bg-[#FF6B35] text-white px-6 py-2 rounded text-xs hover:scale-105 transition"
                                >
                                    {works[activeIndex].link ? "CASE STUDY" : "COMING SOON"} <ArrowRight className="inline ml-2" size={14} />
                                </Link>
                            </div>
                            <div className="p-6 bg-[#1a1a1a] text-white space-y-3">
                                <h2 className="text-2xl font-bold">{works[activeIndex].title}</h2>
                                <p className="text-sm text-[#ccc]">{works[activeIndex].description}</p>
                                <span className="text-sm text-gray-400">{works[activeIndex].category}</span>

                            </div>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}





// import { ArrowRight, MoveRight } from 'lucide-react';
// import Image from 'next/image'
// import Link from 'next/link';
// import { MotionDiv } from './MotionDiv';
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
//         <MotionDiv id="work" className="flex flex-col items-start gap-5 mb-16 iphone:mb-44 ">
//             <h3 className="text-[#BBB0B0] text-lg iphone:text-3xl xl:text-[40px] mb-10 iphone:mb-20">Selected <span className="text-white">Works</span></h3>
//             <div className="flex flex-col gap-16 iphone:gap-24">


//                 {works.map((item, index) => (
//                     <div key={index} className="flex flex-col gap-4 lg:gap-8 iphone:flex-row iphone:even:flex-row-reverse items-center justify-around">
//                         <div className="iphone:w-[50%]  lg:w-[40%] max-w-[802px]">
//                             {/* lg:h-[490px] sm:h-96 transition-all duration-700 */}
//                             {/* w-full h-full sm:w-[460px] lg:w-[664px] xl:w-[802px]  shrink-0 2*/}
//                             {/* group-hover:rotate-x-10 group-hover:scale-90 transform-gpu origin-center */}
//                             {/* style={{
//                                     transformStyle: 'preserve-3d',
//                                     transform: 'translateZ(0)' // Force GPU acceleration
//                                 }} */}
//                             <Image
//                                 src={`/selected_works/${item.name}.png`}
//                                 alt={item.name}
//                                 width={802}
//                                 height={490}
//                                 placeholder="blur"
//                                 blurDataURL="Anika Alam Oyishi's Image"
//                                 className="object-contain w-full h-full
//       transition-all duration-1000 ease-in-out hover:rotate-x-[50deg] hover:rotate-z-[10deg] hover:scale-95  xl:hover:scale-[85%]
//       cursor-pointer active:scale-75
//       "

//                             />

//                             {/* sm:min-w-[624px] min-w-[300px] */}
//                         </div>
//                         {/* sm:min-h-[490px] min-h-[235px] */}
//                         <div className="flex flex-col items-start justify-between iphone:w-[50%] h-full py-4 gap-3 lg:gap-8 ">
//                             <h4 className="text-[#E3E4E6] text-[12px] sm:text-base leading-normal font-semibold">{item.title.toUpperCase()}</h4>
//                             <p className="text-[#BBB0B0] text-sm sm:text-xl xl:text-[32px] leading-normal font-light">{item.description}
//                             </p>
//                             <span className="text-[#E3E4E6] text-[12px] sm:text-lg leading-normal font-light">{item.category}</span>
//                             <Link href={item.link ? item.link : "#"} className={` transition-all duration-300 delay-75  flex items-center gap-1.5 self-center iphone:self-start px-5 py-2 iphone:px-7 iphone:py-2 ${item.link ? "bg-[#FF6B35] hover:scale-105 cursor-pointer active:scale-75 transition-all" : "bg-[#da3b01]"}  text-[10px] font-semibold leading-normal text-white`}>{item.link ? "CASE STUDY" : "COMING SOON"} <ArrowRight className="w-[13px] h-[13px] iphone:w-[24px] iphone:h-[24px]" /></Link>
//                         </div>
//                     </div>

//                 ))}
//             </div>
//         </MotionDiv>

//     )
// }

// export default SelectedWorks

// "use client";

// import { useState, useEffect } from 'react';
// import { ArrowRight, MousePointerClick } from 'lucide-react';
// import Image from 'next/image';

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
//     const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
//     const [isHovering, setIsHovering] = useState(false);
//     const [hoveredImage, setHoveredImage] = useState(null);

//     useEffect(() => {
//         const handleMouseMove = (e) => {
//             setCursorPosition({ x: e.clientX, y: e.clientY });
//         };

//         window.addEventListener('mousemove', handleMouseMove);

//         return () => {
//             window.removeEventListener('mousemove', handleMouseMove);
//         };
//     }, []);

//     return (
//         <section id="work" className="flex flex-col items-start gap-5 mb-16 iphone:mb-44 relative">
//             <h3 className="text-[#BBB0B0] text-lg iphone:text-3xl xl:text-[40px] mb-10 iphone:mb-20">
//                 Selected <span className="text-white">Works</span>
//             </h3>

//             {/* Custom cursor that shows when hovering over images */}
//             {isHovering && (
//                 <div
//                     className="fixed pointer-events-none z-50 transition-opacity duration-300"
//                     style={{
//                         left: `${cursorPosition.x}px`,
//                         top: `${cursorPosition.y}px`,
//                         transform: 'translate(-50%, -50%)',
//                     }}
//                 >
//                     <div className="relative">
//                         <div className="w-16 h-16 rounded-full bg-[#FF6B35] flex items-center justify-center">
//                             <MousePointerClick className="text-white w-6 h-6" />
//                         </div>
//                         <span className="absolute left-full ml-2 bg-[#FF6B35] text-white text-xs font-medium px-2 py-1 rounded whitespace-nowrap">
//                             View case study
//                         </span>
//                     </div>
//                 </div>
//             )}

//             <div className="flex flex-col gap-16 iphone:gap-24">
//                 {works.map((item, index) => (
//                     <div
//                         key={index}
//                         className="flex flex-col gap-4 lg:gap-8 iphone:flex-row iphone:even:flex-row-reverse items-center justify-around"
//                     >
//                         <div
//                             className="iphone:w-[50%] lg:w-[40%] max-w-[802px] relative cursor-none"
//                             onMouseEnter={() => {
//                                 setIsHovering(true);
//                                 setHoveredImage(index);
//                             }}
//                             onMouseLeave={() => {
//                                 setIsHovering(false);
//                                 setHoveredImage(null);
//                             }}
//                         >
//                             <Image
//                                 src={`/selected_works/${item.name}.png`}
//                                 alt={item.name}
//                                 width={802}
//                                 height={490}
//                                 placeholder="blur"
//                                 blurDataURL="Anika Alam Oyishi's Image"
//                                 className={`object-contain w-full h-full transition-all duration-300 ${hoveredImage === index ? 'scale-105' : 'scale-100'
//                                     }`}
//                             />
//                         </div>

//                         <div className="flex flex-col items-start justify-between iphone:w-[50%] h-full py-4 gap-3 lg:gap-8">
//                             <h4 className="text-[#E3E4E6] text-[12px] sm:text-base leading-normal font-semibold">
//                                 {item.title.toUpperCase()}
//                             </h4>
//                             <p className="text-[#BBB0B0] text-sm sm:text-xl xl:text-[32px] leading-normal font-light">
//                                 {item.description}
//                             </p>
//                             <span className="text-[#E3E4E6] text-[12px] sm:text-lg leading-normal font-light">
//                                 {item.category}
//                             </span>
//                             <button className="flex items-center gap-1.5 self-center iphone:self-start px-5 py-2 iphone:px-7 iphone:py-2 bg-[#FF6B35] text-[10px] font-semibold leading-normal text-white">
//                                 {item.link ? "CASE STUDY" : "Coming Soon"}
//                                 <ArrowRight className="w-[13px] h-[13px] iphone:w-[24px] iphone:h-[24px]" />
//                             </button>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default SelectedWorks;