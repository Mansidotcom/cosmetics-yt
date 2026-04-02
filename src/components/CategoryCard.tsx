import Image from "next/image";

interface propsType {
  img: string;
  type: string;
  quantity: string;
}

const CategoryCard = ({ img, type, quantity }: propsType) => {
  return (
    <div className="space-y-3 sm:space-y-4">
      <Image
        className="w-32 sm:w-40 md:w-48 lg:w-56 h-auto rounded-full border-2 sm:border-4 md:border-6 lg:border-8 border-white hover:scale-105 transition-transform"
        src={img}
        width={224}
        height={224}
        alt={type}
      />

      <div>
        <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-medium capitalize">{type}</h2>
        <p className="text-gray-300 text-xs sm:text-sm md:text-base">{quantity}</p>
      </div>
    </div>
  );
};

export default CategoryCard;