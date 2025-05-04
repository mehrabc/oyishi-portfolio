import Image from "next/image";
import { ChevronDown, ChevronDownIcon, Dribbble, Linkedin, Mail } from 'lucide-react';
import SeamlessLogoMarquee from "./components/SeamlessLogoMarquee";
import CompanyLogos from "./components/CompanyLogos";
import SelectedWorks from "./components/SelectedWorks";
import WorkExperiences from "./components/WorkExperiences";
import AboutMe from "./components/AboutMe";
import Socials from "./components/Socials";
import HeroSection from "./components/HeroSection";
import Link from "next/link";

const companyLogos = [
  {
    name: 'movetact',
    mobileWidth: 'w-[60.5px]',
    mobileHeight: 'h-[66.52px]',
    desktopWidth: 'sm:w-[152px]',
    desktopHeight: 'sm:h-[140px]'
  },
  {
    name: 'urel',
    mobileWidth: 'w-[80.77px]',
    mobileHeight: 'h-[66.32px]',
    desktopWidth: 'sm:w-[213px]',
    desktopHeight: 'sm:h-[140px]'
  },
  {
    name: 'mantled',
    mobileWidth: 'w-[122.97px]',
    mobileHeight: 'h-[42.66px]',
    desktopWidth: 'sm:w-[340px]',
    desktopHeight: 'sm:h-[68.19px]'
  },
  {
    name: 'karma',
    mobileWidth: 'w-[84.1px]',
    mobileHeight: 'h-[59.79px]',
    desktopWidth: 'sm:w-[223px]',
    desktopHeight: 'sm:h-[120px]'
  }
];

export default function Home() {
  return (
    <main className="flex flex-col items-center w-full">
      <HeroSection />
      <Socials text={"hide"} />
      <Link href="/#work" className="hidden iphone:flex mb-28 p-1.5 hover:ring-1 hover:ring-white  rounded-full transition-all duration-700 hover:translate-y-2 hover:scale-105 hover:[filter:drop-shadow(0_0_10px_rgba(255,255,255,0.35))_drop-shadow(0_0_20px_rgba(255,255,255,0.2))] animate-bounce-slow">

        <svg className="fill-white size-10 cursor-pointer " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z" /></svg>
      </Link>
      <section className="flex flex-col w-full mb-10 iphone:mb-20">
        <p className="mb-6 iphone:mb-10 text-lg iphone:text-[40px] leading-normal font-normal text-[#BBB0B0]">Some of the <span className="text-white">Brands and Companies</span> I've collaborated with</p>
        <SeamlessLogoMarquee />
        {/* <CompanyLogos /> */}
      </section>
      <SelectedWorks />
      <WorkExperiences />
      <AboutMe />
      <Socials />
    </main>
  );
}