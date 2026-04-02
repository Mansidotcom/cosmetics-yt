"use client"
import { Whisper } from "next/font/google";
import { useEffect, useState } from "react";
import ProductData from "../utils/ProductData";
import Products, { IProducts } from "./Products";


const whisper = Whisper({ subsets: ["latin"], weight: ["400"] });

const tabsdData = ["All", "Skin Care", "Lipsticks", "Makeup", "Nail & Wax"];

export default function NewArrival() {

    const [selectedTab, setSelectedTab] = useState(0);
    const [data, setData] = useState([]);

    const shuffleArray = (array: any) => {
        return array
            .map((value: any) => ({ value, sort: Math.random() }))
            .sort((a: any, b: any) => a.sort - b.sort)
            .map((item: any) => item.value)
    }

    useEffect(() => {
        setData(shuffleArray(ProductData).slice(0, 15))
    }, [])

    const handleTab = (index: number) => {
        const category = tabsdData[index].toLowerCase()
        setSelectedTab(index);

        if(category === "all"){
             setData(shuffleArray(ProductData).slice(0, 15));
             return;
        }

        const filterData = ProductData.filter(item => item.category.includes(category))
        setData(shuffleArray(filterData));
    };


    return (
        <div className='container mx-auto px-4 pt-16 sm:pt-24 md:pt-32'>
            <div className='text-center'>
                <h3 className={`${whisper.className} text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-500`}>For your beauty</h3>
                <h2 className="font-semibold text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-2">New Arrival</h2>

                <ul className="flex flex-col xs:flex-wrap sm:flex-row gap-3 sm:gap-4 md:gap-6 justify-center pt-4 sm:pt-6 md:pt-8 uppercase font-medium text-xs sm:text-sm md:text-base lg:text-lg">

                    {
                        tabsdData.map((text, index) => (
                            <li
                                key={index}
                                className={`cursor-pointer text-gray-700 hover:text-pink-500 ${selectedTab === index ? "text-pink-500 font-semibold" : ""
                                    }`}
                                onClick={() => handleTab(index)}
                            >
                                {text}
                            </li>
                        ))
                    }
                </ul>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 pt-6 sm:pt-8 md:pt-12">

                    {
                        data.map((item: IProducts, index) => (

                            <Products
                                key={`${item.id}-${index}`}
                                id={item.id}
                                img={item.img}
                                name={item.name}
                                price={item.price}
                                sale={item.sale}
                            />
                        ))
                    }

                </div>
            </div>

        </div>
    )
}
