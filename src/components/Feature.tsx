

import FeatureCard from "./FeatureCard";

const data = [
    {
        img:"/Discord.svg",
        title:'Naturally Delivered',
        desc:'Natural and organic beauty product'
    },
    {
        img:"/Cpu.svg",
        title:"Free Shipping",
        desc:"Free Shipping on all orders over $99",
    },
    {
        img:"/PhoneOutgoing.svg",
        title:"Secure Paymente",
        desc:"fully protected when online",
    }
];

export default function Feature() {
  return (
   <div className="container mx-auto px-4 pt-12 sm:pt-16 md:pt-20">
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
      
      {data.map((item) =>(

        <FeatureCard 
        
         key={item.title}
         img={item.img}
         title={item.title}
         desc={item.desc}
        />
      ))}
    </div>

   </div>

  )
}
