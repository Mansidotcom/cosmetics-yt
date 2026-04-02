import Image from "next/image";
interface propsType{
    img: string;
    title: string;
    desc: string;
}

export default function FeatureCard({img, title, desc}:propsType){
  return (
    <div className="flex gap-3 sm:gap-4 md:gap-6 items-start md:items-center">
      
      <Image
      className="h-10 sm:h-12 md:h-14 w-auto brightness-0 flex-shrink-0"
      src={img}
      width={60}
      height={50}
      alt={title}
      
      />
      <div className="space-y-1">
        <h2 className="font-medium text-sm sm:text-base md:text-lg uppercase">{title}</h2>
        <p className="text-gray-600 text-xs sm:text-sm md:text-base">{desc}</p>
      </div>
    </div>
  )
}
