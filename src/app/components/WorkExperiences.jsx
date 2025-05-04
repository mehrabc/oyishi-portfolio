'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const experiences = [
    {
        icon: "bdCalling",
        company: "bdCalling IT Ltd.",
        position: "Ux Ui Designer",
        workDescription: [
            "Led UX research and interface design for multiple digital products,ensuring intuitive and user-centered experiences.",
            "Successfully delivered 7+ high-impact UI projects worth over $9,000 with strong client satisfaction.",
            "Trained and mentored junior designers, boosting team performance by 30% through collaboration and guidance.",
            "Maintained high design standards and aligned user needs with business goals across all projects."
        ],
        employmentDate: "March 2025",
        employmentStatus: "Present"
    },
    {
        icon: "bdCalling",
        company: "bdCalling IT Ltd.",
        position: "Jr. Ux Ui Designer",
        workDescription: [
            "Designed user-friendly interfaces by closely collaborating with clients and internal teams.",
            "Completed 10+ UI projects valued at $11,000+, meeting tight deadlines with top-quality output.",
            "Earned 'Rising Star' recognition for consistent performance and delivery excellence.",
            "Played a key role in project planning and execution, ensuring alignment with client vision."
        ],
        employmentDate: "December 2024",
        employmentStatus: "February 2025"
    },
    {
        icon: "urel",
        company: "UDDIPAN Renewable Energy Ltd.",
        position: "Ux Ui Designer (Contractual)",
        workDescription: [
            "Designed and developed a recruitment platform to improve hiring efficiency and user experience.",
            "Collaborated with cross-functional teams to integrate user needs into design features.",
            "Enhanced interface usability, making the product more intuitive for both applicants and admins.",
            "Balanced part-time responsibilities with high-impact contributions to project success."
        ],
        employmentDate: "May 2024",
        employmentStatus: "November 2024"
    },
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.3,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
        },
    },
};

const WorkExperiences = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: false, margin: '-100px' });

    return (
        <section
            id="experience"
            className="flex flex-col items-start justify-between w-full mb-10 iphone:mb-20"
            ref={sectionRef}
        >
            <motion.h3
                className="text-[#BBB0B0] text-lg iphone:text-3xl xl:text-[40px] mb-10 iphone:mb-20"
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                variants={cardVariants}
            >
                My <span className="text-[#BBB0B0]">Experiences</span>
            </motion.h3>

            <motion.section
                className="flex flex-col items-start gap-10 iphone:gap-[60px] w-full"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
            >
                {experiences.map((item, index) => (
                    <motion.div
                        key={index}
                        variants={cardVariants}
                        className="flex flex-col iphone:flex-row lg:gap-14 iphone:gap-4 px-8 odd:border-l odd:border-[#FF6B35] even:border-r even:border-[#FF6B35] min-w-full justify-between"
                    >
                        <div className="flex flex-col gap-3.5 items-start order-2 iphone:order-1 iphone:max-w-[165px]">
                            <Image
                                src={`/company_logo/${item.icon}_company_logo.png`}
                                width={165}
                                height={164}
                                alt={`${item.company} logo`}
                                className="object-cover iphone:max-w-[165px]"
                            />
                            <span className="text-[#BBB0B0] text-xl iphone:text-2xl font-semibold">{item.company}</span>
                        </div>

                        <div className="flex flex-col gap-4 order-3 iphone:order-2 text-white max-w-[595px]">
                            <h4 className="text-xl iphone:text-2xl font-semibold">{item.position}</h4>
                            <ul className="list-disc text-base font-normal px-8 text-justify">
                                {item.workDescription.map((desc, i) => (
                                    <li key={i}>{desc}</li>
                                ))}
                            </ul>
                        </div>

                        <span className="text-base text-white font-normal order-1 iphone:order-3 iphone:ml-auto">
                            {item.employmentDate} - {item.employmentStatus}
                        </span>
                    </motion.div>
                ))}
            </motion.section>
        </section>
    );
};

export default WorkExperiences;