import { Plane } from "lucide-react";
import Link from "next/link";

export default function Navbar(){


    return(

        <nav className="h-24 w-full bg-[#1f3a5f] flex justify-between items-center p-4">
            <Link href="/"><h1 className="text-xl text-white font-semibold">TRIPMATE <Plane size={40}/></h1></Link>
                        <Link href="/" className="text-[#ffffff]"> explore</Link>
            <Link href="/" className="text-[#ffffff]">my trip</Link>
            <Link href="/" className="text-[#ffffff]">login</Link>

        </nav>
    )
}