
import { Whisper } from "next/font/google";
import CategoryCard from "./CategoryCard";

const whisper = Whisper({ subsets: ["latin"], weight: ["400"] });


const data = [
    {
        img: "/p1.jpg",
    type: "makeup",
    quantity:"(4 Items)",
    },
    {
        img: "/n1.jpg",
    type: "nail & wax",
    quantity:"(8 Items)",
    },
    {
        img: "/ski.jpg",
    type: "skincare",
    quantity:"(6 Items)",
    },
]

export default function Category() {
  return (
    <div className="bg-[url(/d.jpg)] bg-cover bg-center py-12 sm:py-16 md:py-20 mt-20 sm:mt-32">
      <div className="container mx-auto px-4 text-center text-white">
        <h3 className={`${whisper.className} text-3xl sm:text-4xl md:text-5xl text-gray-300`}>
          Favorite Category
        </h3>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium mt-2">Top Category</h2>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 md:gap-12 lg:gap-16 pt-6 sm:pt-8 md:pt-12">

    {
  data.map((item) => (
    <CategoryCard
      key={item.type}
      img={item.img}
      type={item.type}
      quantity={item.quantity}
    />
  ))
}
        </div>
      </div>
    </div>

  )
}
