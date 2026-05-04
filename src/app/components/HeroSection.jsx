import { MotionDiv } from "./MotionDiv"
import React from "react"

const variants = {
    hidden: { opacity: 0, x: -20, filter: "blur(10px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)" }
}
const textParts = [
    { text: "Hi, ", isOrange: false },
    { text: "I'm ", isOrange: false, },
    { text: "Anika Alam Oyishi", isOrange: true, spacing: true, lineBreakAfter: true },
    { text: "I lead ", isOrange: false },
    { text: "UX/UI direction ", isOrange: true },
    { text: "and make strategic design decisions ", isOrange: false },
    { text: "that guide teams toward high-quality, user-centered", isOrange: false },
    { text: "product experiences", isOrange: true },
    { text: ".", isOrange: false }
    // { text: "Intuitive ", isOrange: true },
    // { text: "Interfaces", isOrange: true, },
    // { text: "", isOrange: false, lineBreakAfter: true },
    // { text: "Engaging ", isOrange: true },
    // { text: "Interactions", isOrange: true },
    // { text: "that guide teams toward high-quality, user-centered product experiences.", isOrange: false },
    // { text: "data-driven ", isOrange: false },
    // { text: "user experiences through ", isOrange: false },
    // { text: "UX Research", isOrange: true, lineBreakBefore: false }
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
                const spacing = typeof part === 'string' ? false : part.spacing
                return (
                    <React.Fragment key={index}
                    >


                        {lineBreakBefore && <br />}
                        <MotionDiv
                            variants={variants}
                            className={`${isOrange ? "text-[#FF6B35]" : ""} ${spacing ? "mb-6" : ""} inline-block`}
                            initial="hidden"
                            animate="visible"
                            transition={{
                                duration: index == 0 ? 0.2 : 0.5,
                                delay: index * 0.15,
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