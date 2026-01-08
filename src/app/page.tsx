import HeroSection from "@/components/pages/home/HeroSection";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
     <div>
      <HeroSection />
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Welcome to CodeBdTech
        </h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto">
          We are a leading software development agency based in Dhaka, Bangladesh, 
          specializing in creating cutting-edge digital solutions for businesses worldwide.
          With our team of expert developers and designers, we transform your ideas into reality.
        </p>
      </div>
    </div>
    </div>
  );
}
