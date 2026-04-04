
import Hero from "../components/Hero";
import Feature from "../components/Feature";
import NewArrival from "../components/NewArrival";
import Category from "../components/Category";
import BolgSection from "../components/BolgSection"; 
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans ">
    <Hero/>
    <Feature/>
    <NewArrival />
    <Category/>
    <BolgSection/> 
    </div>
  );
}
