import { MotionDiv } from "./MotionDiv"
import React from "react"

const variants = {
    hidden: { opacity: 0, x: -20, filter: "blur(10px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)" }
}
const textParts = [
    { text: "My work ", isOrange: false },
    { text: "focuses on ", isOrange: false },
    { text: "crafting ", isOrange: false },
    { text: "Intuitive ", isOrange: true },
    { text: "Interfaces", isOrange: true, },
    { text: ",", isOrange: false, lineBreakAfter: true },
    { text: "Engaging ", isOrange: true },
    { text: "Interactions", isOrange: true },
    { text: ", and ", isOrange: false },
    { text: "data-driven ", isOrange: false },
    { text: "user experiences through ", isOrange: false },
    { text: "UX Research", isOrange: true, lineBreakBefore: false }
]


const HeroSection = () => {
    return (
        <div
            className=" transition-all duration-700 text-white font-normal text-2xl iphone:text-[56px]  leading-normal 
             tracking-[-0.02em] text-center mb-10 iphone:mb-14 ">

            {textParts.map((part, index) => {
                // Handle both string and object parts
                const content = typeof part === 'string' ? part : part.text
                const isOrange = typeof part === 'string' ? false : part.isOrange
                const lineBreakBefore = typeof part === 'string' ? false : part.lineBreakBefore
                const lineBreakAfter = typeof part === 'string' ? false : part.lineBreakAfter

                return (
                    <React.Fragment key={index}
                    >


                        {lineBreakBefore && <br />}
                        {console.log(index == 0)}
                        <MotionDiv
                            variants={variants}
                            className={`${isOrange ? "text-[#FF6B35]" : ""} inline-block`}
                            // initial={{ opacity: 0, filter: "blur(4px)", y: -120 }}
                            // animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                            initial="hidden"
                            animate="visible"
                            transition={{
                                duration: index == 0 ? 0.2 : 0.5,
                                delay: index * 0.15, // Stagger the animation
                                ease: "easeOut"
                            }}
                            style={{ whiteSpace: 'pre' }}
                        >
                            {content}
                        </MotionDiv>
                        {lineBreakAfter && <br />}
                    </React.Fragment>
                )
            })}
        </div>

    )
}

export default HeroSection