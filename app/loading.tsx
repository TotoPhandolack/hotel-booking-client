import { assets } from "@/public/Assets/assets";
import Image from "next/image";

const LoadingPage = () => {
  return (
    <div className="flex justify-center items-center h-[100vh] w-[100vw]">
      <Image src={assets.loading} height={100} width={100} alt="Loading..." />
    </div>
  );
};

export default LoadingPage;
