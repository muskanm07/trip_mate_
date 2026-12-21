import { ArrowBigDown, Calendar, Plane } from "lucide-react"


export default function Hero(){


    return(
       <div className="flex flex-col justify-center items-center bg-[#FFFFFF] gap-8 p-12">
        <h1 className="text-3xl font-bold">Adventure is calling. What's your destination?</h1>
        <p className="text-xl font-semibold">Plan your trips, organize your itinerary, track your budget, and keep every travel detail in one place.</p>
        <button className="bg-[#1f3a5f] text-[#fff] rounded-2xl p-2 flex gap-2"><Calendar/> Plan my trip</button>
       </div> 
    )
}