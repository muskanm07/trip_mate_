import { destinationCards } from "../types/DestinationCard"
import { ArrowBigRight } from "lucide-react"
import Image from "next/image";
export default function DestinationCard(){

    return(
        <>
        <h1 className="text-xl mx-6">Featured Destination →</h1>
        <div className="flex justify-between items-center m-4">
            
            {destinationCards.map((d,c)=>(
                <div key={c} className="flex flex-col justify-center items-center p-2 bg-[#F3F4F6] h-100 rounded-xl gap-2">
                    <Image  src={d.image || "/placeholder.jpg"} 
                    alt={d.title}
                    height={400}
                    width={300}
                    className="rounded-xl"/>
                    <h1 className="text-lg font-semibold">{d.title}</h1>
                    <p className="text-[#374151] text-sm">{d.subtitle}</p>
                    <p className="text-sm">{d.description}</p>
                    <button className="bg-[#1f3a5f] text-[#fff] rounded-2xl p-2 flex gap-2"><ArrowBigRight size={12} className="my-2"/>explore destination</button>
                </div>
            ))}

        </div>
        </>

    )
}