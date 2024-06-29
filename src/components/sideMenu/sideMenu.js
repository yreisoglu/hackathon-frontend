import Image from "next/image";
import {
  House,
  LaptopMinimal,
  LayoutDashboard,
  Wallet,
  ScrollText,
  RotateCcw,
} from "lucide-react";

const SideMenu = () => {
  return (
    <div className="w-20 h-screen border-r-2 z-10">
      <ul className="pt-4 flex flex-col items-center">
        <li className="mb-4">
          <Image
            className="w-12 mb-8"
            src="/rockads_image.png"
            width={200}
            height={200}
            alt="rockads logo"
          />
        </li>
        <li className="mb-6">
          <House size={27} className="text-gray-400 cursor-pointer" />
        </li>
        <li className="mb-6 bg-slate-100 rounded-lg p-2">
          <LaptopMinimal size={27} className="text-blue-500 " />
        </li>
        <li className="mb-6">
          <LayoutDashboard size={27} className="text-gray-400 cursor-pointer" />
        </li>
        <li className="mb-6">
          <Wallet size={27} className="text-gray-400 cursor-pointer" />
        </li>
        <li className="mb-6">
          <ScrollText size={27} className="text-gray-400 cursor-pointer" />
        </li>
        <li className="mb-6">
          <RotateCcw size={27} className="text-gray-400 cursor-pointer" />
        </li>
      </ul>
    </div>
  );
};

export default SideMenu;
