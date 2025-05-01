// "use client"
// import { motion } from "motion/react"

// import { useInView } from 'react-intersection-observer';
const HeroSection = () => {
    // const { ref: myRef, inView: isVisible, entry } = useInView({
    //     initialInView: true,
    // });
    return (
        // ref={myRef} className={`${isVisible ? "opacity-100 blur-none translate-y-0" : "opacity-0 -translate-y-32 blur-sm"} transition-all duration-700 text-white 
        // font-normal text-2xl iphone:text-[56px]  leading-normal tracking-[-0.02em] text-center mb-10 iphone:mb-14`}
        <section >
            <h1
                className="heroElement transition-all duration-700 text-white font-normal text-2xl iphone:text-[56px]  leading-normal 
            tracking-[-0.02em] text-center mb-10 iphone:mb-14 "
            >My work focuses on crafting <span className="text-[#FF6B35]">Intuitive <br />
                    Interfaces </span>, <span className="text-[#FF6B35]">Engaging interactions</span>, and <br />
                data-driven user experiences through <br />
                <span className="text-[#FF6B35]">UX Research</span>
            </h1>
        </section>
    )
}

export default HeroSection
// "use client"
// import React from 'react';
// import { motion } from 'motion/react';
// import { useInView } from 'react-intersection-observer';
// const HeroSection = () => {
//     // Split the text into parts that should animate separately
//     // Use <br/> for line breaks that should be preserved
//     const { ref: myRef, inView: isVisible, entry } = useInView({
//         initialInView: true,
//     });
//     const textParts = [
//         "My work focuses on crafting ",
//         { text: "Intuitive ", isOrange: true },
//         { text: "Interfaces", isOrange: true, },
//         { text: ",", isOrange: false, lineBreakAfter: true },
//         { text: "Engaging interactions", isOrange: true },
//         ", and ",
//         "data-driven user experiences through ",
//         { text: "UX Research", isOrange: true, lineBreakBefore: false }
//     ]

//     return (
//         <section ref={myRef} className={`${isVisible ? "" : ""} text-white font-normal text-2xl iphone:text-[56px] leading-normal tracking-[-0.02em] text-center mb-10 iphone:mb-14`}>
//             <motion.h1
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ duration: 0.5 }}
//             >
//                 {textParts.map((part, index) => {
//                     // Handle both string and object parts
//                     const content = typeof part === 'string' ? part : part.text
//                     const isOrange = typeof part === 'string' ? false : part.isOrange
//                     const lineBreakBefore = typeof part === 'string' ? false : part.lineBreakBefore
//                     const lineBreakAfter = typeof part === 'string' ? false : part.lineBreakAfter

//                     return (
//                         <React.Fragment key={index}>
//                             {lineBreakBefore && <br />}
//                             {console.log(index == 0)}
//                             <motion.span
//                                 className={isOrange ? "text-[#FF6B35]" : ""}
//                                 initial={{ opacity: 0, filter: "blur(4px)" }}
//                                 animate={{ opacity: 1, filter: "blur(0px)" }}
//                                 transition={{
//                                     duration: index == 0 ? 0.1 : 0.5,
//                                     delay: index * 0.1, // Stagger the animation
//                                     ease: "easeOut"
//                                 }}
//                             >
//                                 {content}
//                             </motion.span>
//                             {lineBreakAfter && <br />}
//                         </React.Fragment>
//                     )
//                 })}
//             </motion.h1>
//         </section>
//     )
// }

// export default HeroSection
