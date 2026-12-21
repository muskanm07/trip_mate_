import { whyTripMate } from "../types/WhyTripMate"


export default function WhyTripmate(){


    return(
        <div className="flex jutify-center items-center gap-2 p-4 ">
            {whyTripMate.map((val,id)=>(
                <div key={id} className="flex flex-col jutify-center items-center gap-4 bg-[#F3F4F6] h-60 rounded-xl py-4 px-2 md:p-14">
                    <p><val.icon size={25}/></p>
                    <p className="font-semibold text-lg">{val.subtitle}</p>
                    <p className="text-[#374151] ">{val.description}</p>
                    
                </div>
            ))}
            <button className="w-36 bg-[#1f3a5f] text-[#fff] text-sm rounded-2xl  md:w-36 p-2">Start Planning →</button>
        </div>
    )
}