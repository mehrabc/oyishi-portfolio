import Image from "next/image";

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

export default function CompanyLogos() {
    return (
        <div className="flex  items-center gap-12  justify-between">
            {companyLogos.map((logo, index) => (
                <div
                    key={index}
                    className={`relative ${logo.mobileWidth} ${logo.mobileHeight} ${logo.desktopWidth} ${logo.desktopHeight}`}
                >
                    <Image
                        src={`/company_logo/${logo.name}_company_logo.png`}
                        alt={logo.name}
                        fill
                        className="object-contain"
                        sizes="(max-width: 640px) 100vw, 200px"
                    />
                </div>
            ))}
        </div>
    );
}
