// import React from 'react'
// const projects = [
//     {
//         link: 'https://www.stampezee.com/en',
//         name: 'Stampezee',
//         mobileWidth: 'w-[653px]',
//         mobileHeight: 'h-[489px]',
//         desktopWidth: 'sm:w-[653px]',
//         desktopHeight: 'sm:h-[489px]',
//         category: "Website/Dashboard/Mobile App",
//         title: "STAMPEZEE - all-in-one digital loyalty ecosystem",
//         description: "StampEzee is a digital loyalty system that replaces paper cards with a mobile experience, featuring onboarding, oversight, a Retailer Dashboard, a Loyalty Executive App, and a User App for tracking rewards."
//     },
//     {
//         link: 'https://dribbble.com/shots/25930642-STAMPEZEE-Digital-Loyalty-Ecosystem',
//         name: 'Turo & Reid',
//         mobileWidth: 'w-[653px]',
//         mobileHeight: 'h-[489px]',
//         desktopWidth: 'sm:w-[653px]',
//         desktopHeight: 'sm:h-[489px]',
//         category: "Website/Dashboard",
//         title: "Turo & Reid - showcasing legal services",
//         description: "Turo & Reid is a full-service law firm delivering clear, strategic legal solutions with a focus on integrity, precision, and client success. We combine experience with a practical approach to help individuals and businesses navigate complex legal matters with confidence."
//     },
//     {
//         link: 'https://yoga.ecosoftllc.com/',
//         name: 'Serenizen',
//         mobileWidth: 'w-[653px]',
//         mobileHeight: 'h-[489px]',
//         desktopWidth: 'sm:w-[653px]',
//         desktopHeight: 'sm:h-[489px]',
//         category: "Website/Dashboard",
//         title: "Serenizen - mindful website for yoga",
//         description: "SereniZen is a modern yoga and wellness space designed to help you slow down, reconnect, and find balance in everyday life. Blending mindful movement, breathwork, and meditation, it offers a calm, supportive environment for both beginners and experienced practitioners. "
//     },
//     {
//         link: 'https://construction.ecosoftllc.com/',
//         name: 'Build Co',
//         mobileWidth: 'w-[653px]',
//         mobileHeight: 'h-[489px]',
//         desktopWidth: 'sm:w-[653px]',
//         desktopHeight: 'sm:h-[489px]',
//         category: "Website/Dashboard",
//         title: "BUILDCO - To generate leads for BUILDCO",
//         description: "Build Co is an AI-powered construction project management platform that takes the complexity out of large-scale project operations. It automates essential but time-consuming tasks like budget tracking, status reporting, and documentation, allowing teams to focus on execution rather than administration. With real-time profit tracking and predictive risk management tools, it helps contractors identify potential budget overruns early and make informed decisions. The platform brings clarity, efficiency, and control to an industry often burdened by manual processes."
//     }
// ]

// const LiveProjects = () => {
//     return (
//         <section className="text-white w-full font-normal text-lg iphone:text-2xl leading-normal tracking-[-0.02em] text-center mb-10 iphone:mb-14">

//             <h3>Some <span>Live Projects</span></h3>
//             <div className="mt-6 iphone:mt-10 grid grid-cols-1 gap-5 iphone:grid-cols-2 iphone:gap-x-8 iphone:gap-y-32 text-[#BBB0B0]">
//                 <div className="border border-[#BBB0B0] p-4 rounded-lg">
//                     <h4 className="text-white">Title</h4>
//                     <div className="mb-2">
//                         <img src="/path/to/project1-image.jpg" alt="Project 1" className="w-full h-auto rounded-lg" />
//                         <span className="text-white">Website/Dashboard/Mobile App</span>
//                         <p>Description of Project 1</p>
//                     </div>

//                 </div>
//                 <div className="border border-[#BBB0B0] p-4 rounded-lg">
//                     <div className="mb-2">
//                         <img src="/path/to/project2-image.jpg" alt="Project 2" className="w-full h-auto rounded-lg" />
//                     </div>
//                     <h4 className="text-white">Project 2</h4>
//                     <p>Description of Project 2</p>
//                 </div>
//                 <div className="border border-[#BBB0B0] p-4 rounded-lg">
//                     <div className="mb-2">
//                         <img src="/path/to/project3-image.jpg" alt="Project 3" className="w-full h-auto rounded-lg" />
//                     </div>
//                     <h4 className="text-white">Project 3</h4>
//                     <p>Description of Project 3</p>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default LiveProjects

'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
    {
        link: 'https://www.stampezee.com/en',
        name: 'Stampezee',
        mobileWidth: 'w-[653px]',
        mobileHeight: 'h-[489px]',
        desktopWidth: 'sm:w-[653px]',
        desktopHeight: 'sm:h-[489px]',
        category: "Website/Dashboard/Mobile App",
        title: "STAMPEZEE - all-in-one digital loyalty ecosystem",
        description: "StampEzee is a digital loyalty system that replaces paper cards with a mobile experience, featuring onboarding, oversight, a Retailer Dashboard, a Loyalty Executive App, and a User App for tracking rewards."
    },
    {
        link: 'https://dribbble.com/shots/25930642-STAMPEZEE-Digital-Loyalty-Ecosystem',
        name: 'Turo & Reid',
        mobileWidth: 'w-[653px]',
        mobileHeight: 'h-[489px]',
        desktopWidth: 'sm:w-[653px]',
        desktopHeight: 'sm:h-[489px]',
        category: "Website/Dashboard",
        title: "Turo & Reid - showcasing legal services",
        description: "Turo & Reid is a full-service law firm delivering clear, strategic legal solutions with a focus on integrity, precision, and client success. We combine experience with a practical approach to help individuals and businesses navigate complex legal matters with confidence."
    },
    {
        link: 'https://yoga.ecosoftllc.com/',
        name: 'Serenizen',
        mobileWidth: 'w-[653px]',
        mobileHeight: 'h-[489px]',
        desktopWidth: 'sm:w-[653px]',
        desktopHeight: 'sm:h-[489px]',
        category: "Website/Dashboard",
        title: "Serenizen - mindful website for yoga",
        description: "SereniZen is a modern yoga and wellness space designed to help you slow down, reconnect, and find balance in everyday life. Blending mindful movement, breathwork, and meditation, it offers a calm, supportive environment for both beginners and experienced practitioners. "
    },
    {
        link: 'https://construction.ecosoftllc.com/',
        name: 'Build Co',
        mobileWidth: 'w-[653px]',
        mobileHeight: 'h-[489px]',
        desktopWidth: 'sm:w-[653px]',
        desktopHeight: 'sm:h-[489px]',
        category: "Website/Dashboard",
        title: "BUILDCO - To generate leads for BUILDCO",
        description: "Build Co is an AI-powered construction project management platform that takes the complexity out of large-scale project operations. It automates essential but time-consuming tasks like budget tracking, status reporting, and documentation, allowing teams to focus on execution rather than administration."
        // . With real-time profit tracking and predictive risk management tools, it helps contractors identify potential budget overruns early and make informed decisions. The platform brings clarity, efficiency, and control to an industry often burdened by manual processes.
    }
];


export default function LiveProjects() {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <>
            {/* SECTION */}
            <div className="mb-16">
                <h2 className="text-[#BBB0B0] text-lg iphone:text-3xl xl:text-[40px] mb-10 iphone:mb-20">
                    Some Live Projects
                </h2>

                {/* GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {projects.map((item, index) => (
                        <motion.div
                            key={index}
                            layoutId={`card-${index}`}
                            className="flex flex-col gap-4 cursor-pointer"
                            onClick={() => setActiveIndex(index)}
                        >
                            <h4 className="text-[#E3E4E6] text-sm sm:text-lg font-semibold">
                                {item.title}
                            </h4>
                            {/* IMAGE */}
                            <div className="relative rounded-xl overflow-hidden">
                                <Image
                                    src={`/live_projects/${item.name}.png`}
                                    alt={item.name}
                                    width={653}
                                    height={489}
                                    className="w-full h-auto object-contain rounded-xl transition duration-500 hover:scale-105"
                                />

                                {/* BUTTON OVERLAY */}
                                <div className="absolute bottom-3 right-3">
                                    <div className="flex items-center gap-2 bg-[#FF6B35] text-white px-5 py-2 rounded-full border border-white/20 hover:scale-105 transition">
                                        <span className="text-xs font-medium tracking-wide">LIVE</span>
                                        <ArrowRight size={14} />
                                    </div>
                                </div>
                            </div>

                            {/* TEXT */}
                            <div className="space-y-2">
                                <span className="text-sm text-[#888] uppercase tracking-wider">
                                    {item.category}
                                </span>



                                <p className="text-[#BBB0B0] text-sm sm:text-xl ">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {activeIndex !== null && (
                    <motion.div
                        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center"
                        onClick={() => setActiveIndex(null)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            layoutId={`card-${activeIndex}`}
                            className="bg-[#1a1a1a] rounded-xl overflow-hidden max-w-3xl w-full mx-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={`/live_projects/${projects[activeIndex].name}.png`}
                                alt={projects[activeIndex].name}
                                width={1000}
                                height={600}
                                className="w-full h-auto object-cover"
                            />

                            <div className="p-6 space-y-3 text-white">
                                <h2 className="text-xl font-bold">
                                    {projects[activeIndex].title}
                                </h2>

                                <p className="text-sm text-[#ccc]">
                                    {projects[activeIndex].description}
                                </p>

                                {/* Category + Button on same row, space-between */}
                                <div className="flex items-center justify-between pt-1">
                                    <span className="text-sm text-gray-400">
                                        {projects[activeIndex].category}
                                    </span>

                                    {/* Gradient border wrapper */}
                                    <Link
                                        href={projects[activeIndex].link}
                                        target="_blank"
                                        className="inline-flex items-center gap-2 bg-[#FF6B35] text-white px-5 py-2 rounded-full border border-white/20 hover:scale-105 transition"
                                    >
                                        <span className="text-xs font-medium tracking-wide">VIEW LIVE</span>
                                        <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </div>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}