'use client';
import Image from 'next/image';
import { useRef } from 'react';
import { motion, useAnimationFrame } from 'framer-motion';

const compLogos = ['movetact', 'urel', 'mantled', 'karma', '41', 'zorba', 'dating', 'hair', 'odaboo', 'weClick', 'wheelChair', 'w', 'vibez', 'tempo', 'swiftDrive', 'weather',
    'onePlusOne'
];
const logos = [...compLogos, ...compLogos]; // just once for looping effect

export default function SeamlessLogoMarquee() {
    const containerRef = useRef();
    const firstSetRef = useRef();
    const translateX = useRef(0);

    useAnimationFrame((t, delta) => {
        if (!containerRef.current || !firstSetRef.current) return;

        // Adjust speed here (0.05 is moderate speed)
        translateX.current -= 0.05 * delta;

        // When the first set is completely off screen to the left
        if (translateX.current <= -firstSetRef.current.offsetWidth) {
            translateX.current = 0;
        }

        containerRef.current.style.transform = `translateX(${translateX.current}px)`;
    });

    return (
        <div className="relative overflow-hidden w-full py-8">
            <div
                ref={containerRef}
                className="flex gap-10 w-max"
            >
                {/* First set of logos (visible) */}
                <div ref={firstSetRef} className="flex gap-10">
                    {logos.map((name, idx) => (
                        <LogoItem key={`first-${idx}`} name={name} />
                    ))}
                </div>

                {/* Second set of logos (duplicate for seamless looping) */}
                <div className="flex gap-10">
                    {logos.map((name, idx) => (
                        <LogoItem key={`second-${idx}`} name={name} />
                    ))}
                </div>
            </div>
        </div>
    );
}

function LogoItem({ name }) {
    return (
        <div className="relative w-28 h-20 sm:w-52 sm:h-36 flex-shrink-0">
            <Image
                src={`/company_logo/${name}_company_logo.png`}
                alt={`${name} logo`}
                fill
                className="object-contain"
                priority
            />
        </div>
    );
}

// const fullLogoList = [...logos, ...logos, ...logos]; // repeat for seamless flow

// export default function SeamlessLogoMarquee() {
//     const containerRef = useRef();
//     const translateX = useRef(0);

//     useAnimationFrame((t, delta) => {
//         const container = containerRef.current;
//         if (container) {
//             translateX.current -= 0.05 * delta; // speed
//             if (translateX.current < -container.scrollWidth / 3) {
//                 translateX.current = 0; // reset
//             }
//             container.style.transform = `translateX(${translateX.current}px)`;
//         }
//     });

//     return (
//         <div className="overflow-hidden w-full py-8">
//             <div ref={containerRef} className="flex gap-10 w-max">
//                 {fullLogoList.map((name, idx) => (
//                     <div
//                         key={idx}
//                         className="relative w-28 h-20 sm:w-52 sm:h-36 flex-shrink-0"
//                     >
//                         <Image
//                             src={`/company_logo/${name}_company_logo.png`}
//                             alt={`${name} logo`}
//                             fill
//                             className="object-contain"
//                             priority
//                         />
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }
