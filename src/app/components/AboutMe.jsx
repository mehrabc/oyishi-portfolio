import Image from "next/image"
import { MotionDiv } from "./MotionDiv"

const aboutMeImages = ['anika_alam_oyishi_graduation_image', 'anika_alam_oyishi_travel_image', 'anika_alam_oyishi_image']
const AboutMe = () => {
    return (
        <MotionDiv

            id="about" className="flex flex-col iphone:flex-row items-center gap-9 mb-10 iphone:mb-52">

            <div className="flex flex-col iphone:max-w-[50%] iphone:gap-2 xl:gap-4 gap-10">
                <h4 className="text-lg lg:text-2xl xl:text-3xl  font-semibold iphone:text-white text-[#E3E4E6]/55">A BIT <span className="text-[#E3E4E6] iphone:text-white
                "> ABOUT ME</span></h4>
                <p className="text-base iphone:text-xl lg:text-2xl xl:text-[32px] xl:leading-normal text-[#E3E4E6]">
                    Hey, I'm a curious nerd with a passion for learning and a love for crafting seamless user
                    experiences. As a <span className="text-white font-semibold">UI designer and UX researcher and Computer Science (CSE) graduate, </span>
                    I’m always diving deep into what makes digital products intuitive and delightful. When
                    I'm not geeking out over design systems or user flows, you'll probably find me <span className="text-white font-semibold">Traveling
                        To New Places, Soaking In Different Cultures, Or Vibing To Good Music.</span> Big fan of
                    feel-good sitcoms; <span className="text-white font-semibold">Friends</span> and <span className="text-white font-semibold">Modern Family</span> are my comfort shows.
                </p>
            </div>
            <div className="grid grid-cols-3  iphone:grid-cols-2 iphone:grid-rows-2 gap-x-1 iphone:gap-x-4 xl:gap-x-8 iphone:gap-y-4 xl:gap-y-8 iphone:min-w-[55%] pointer-events-none">
                {aboutMeImages.map((item, index) => (
                    <MotionDiv

                        initial={{ y: 50, opacity: 0, filter: "blur(4px)" }}
                        whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 * index, duration: 1.2, ease: "easeIn" }}
                        className="iphone:nth-[1]:row-span-2 iphone:self-center "
                        key={index}>
                        <Image

                            src={`/about_me/${item}.png`}
                            width={385}
                            height={408}
                            alt={item}
                            placeholder="blur"
                            blurDataURL="Anika Alam Oyishi's Image"
                            className="object-cover w-full h-full rounded-2xl" />
                    </MotionDiv>
                ))}
            </div>

        </MotionDiv>

    )
}

export default AboutMe