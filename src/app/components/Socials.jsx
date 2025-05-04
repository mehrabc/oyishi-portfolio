"use client"
import { Dribbble, Linkedin, Mail } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { delay, motion } from "motion/react"
import { animate } from 'motion'
const animationVariants = {
    initial: {
        opacity: 0,
        y: 150,
    },
    animate: {
        opacity: 1,
        y: 0,
        transition: {
            type: {},
            delay: 0.05
        },
    }
}
const Socials = ({ text }) => {
    return (
        <motion.div className="flex flex-col  text-[#E3E4E68C]">
            {text !== "hide" && (
                <>
                    <h3 className="mb-2 text-2xl iphone:text-[56px] leading-normal font-semibold text-center">Get <span className="text-white">in Touch.</span></h3>
                    <span className="text-[10px] iphone:text-lg font-light text-center mb-6 iphone:mb-12">So that we can talk more about...</span>
                </>
            )}
            <motion.div
                // initial={{ transform: "translateX(100px)" }}
                // animate={{ transform: "translateX(0px)" }}
                // transition={{ type: "spring", duration: 2, stiffness: 20 }}
                // initial={{ y: 250, opacity: 0, scale: 0 }}
                // animate={{ y: 0, opacity: 1, scale: 1 }}
                // transition={{ delay: 0.4, duration: 0.7, type: "spring", stiffness: 30 }}
                className="flex gap-14 mb-10 iphone:mb-11 justify-between">
                <motion.div
                    // initial={{ opacity: 0.7, scale: 0 }}
                    // animate={{ opacity: 1, scale: 1 }}
                    // transition={{ duration: 0.4, ease: "easeInOut" }}
                    initial={{ y: 250, opacity: 0, scale: 0 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.2, type: "spring", stiffness: 50 }}
                >
                    <Link rel="noopener noreferrer" target="_blank" href={"/"}><Mail size={48} fill="#BBB0B0" stroke='black' className="stroke-1 w-[24px] h-[24px] iphone:w-[48px] iphone:h-[48px] hover:[filter:drop-shadow(0_0_10px_rgba(255,255,255,0.35))_drop-shadow(0_0_20px_rgba(255,255,255,0.2))] hover:stroke-white/60 hover:fill-blue-400 transition-all duration-700" /></Link>
                </motion.div>
                <motion.div
                    // initial={{ opacity: 0.7, scale: 0 }}
                    // animate={{ opacity: 1, scale: 1 }}
                    // transition={{ duration: 1.3, ease: "easeInOut" }}
                    initial={{ y: 250, opacity: 0, scale: 0 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.86, duration: 0.2, type: "spring", stiffness: 50 }}
                >
                    <Link rel="noopener noreferrer" target="_blank" href={"https://dribbble.com/a_oyishi"}><Dribbble size={48} fill="none" stroke="#BBB0B0" className="stroke-2 w-[24px] h-[24px] iphone:w-[48px] iphone:h-[48px] hover:[filter:drop-shadow(0_0_10px_rgba(241,72,137,0.35))_drop-shadow(0_0_20px_rgba(241,72,137,0.2))] hover:stroke-[#f14889] transition-all duration-700 " /></Link>
                </motion.div>
                <motion.div
                    // initial={{ opacity: 0.7, scale: 0 }}
                    // animate={{ opacity: 1, scale: 1 }}
                    // transition={{ duration: 0.4, ease: "easeInOut" }}
                    initial={{ y: 250, opacity: 0, scale: 0 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.92, duration: 0.2, type: "spring", stiffness: 50 }}
                >
                    <Link rel="noopener noreferrer" target="_blank" href={"https://www.linkedin.com/in/anika-alam-oyishi-407a3b19b/"}><Linkedin size={48} fill="#BBB0B0" stroke="none"
                        className=" w-[24px] h-[24px] iphone:w-[48px] iphone:h-[48px] hover:[filter:drop-shadow(0_0_10px_rgba(13,101,190,0.35))_drop-shadow(0_0_20px_rgba(13,101,190,0.2))] 
                hover:fill-[#0d65be] transition-all duration-700"
                    /></Link>
                </motion.div>

            </motion.div>
        </motion.div>
    )
}

export default Socials




{/* <div className="flex flex-col  text-[#E3E4E68C]">
            {text !== "hide" && (
                <>
                    <h3 className="mb-2 text-2xl iphone:text-[56px] leading-normal font-semibold">Get <span className="text-white">in Touch.</span></h3>
                    <span className="text-[10px] iphone:text-lg font-light text-center mb-6 iphone:mb-12">So that we can talk more about...</span>
                </>
            )}
            <div className="flex gap-14 mb-10 iphone:mb-11 justify-between">
                <Link rel="noopener noreferrer" target="_blank" href={"/"}><Mail size={48} fill="#BBB0B0" stroke='black' className="stroke-1 w-[18px] h-[18px] iphone:w-[48px] iphone:h-[48px] hover:[filter:drop-shadow(0_0_10px_rgba(255,255,255,0.35))_drop-shadow(0_0_20px_rgba(255,255,255,0.2))] hover:stroke-white/60 hover:fill-blue-400 transition-all duration-700" /></Link>

                <Link rel="noopener noreferrer" target="_blank" href={"https://dribbble.com/a_oyishi"}><Dribbble size={48} fill="none" stroke="#BBB0B0" className="stroke-2 w-[18px] h-[18px] iphone:w-[48px] iphone:h-[48px] hover:[filter:drop-shadow(0_0_10px_rgba(241,72,137,0.35))_drop-shadow(0_0_20px_rgba(241,72,137,0.2))] hover:stroke-[#f14889] transition-all duration-700 " /></Link>

                <Link rel="noopener noreferrer" target="_blank" href={"https://www.linkedin.com/in/anika-alam-oyishi-407a3b19b/"}><Linkedin size={48} fill="#BBB0B0" stroke="none" className=" w-[18px] h-[18px] iphone:w-[48px] iphone:h-[48px] hover:[filter:drop-shadow(0_0_10px_rgba(13,101,190,0.35))_drop-shadow(0_0_20px_rgba(13,101,190,0.2))] hover:fill-[#0d65be] transition-all duration-700" /></Link>


            </div>
        </div> */}