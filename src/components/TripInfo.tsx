'use client'
import { useState } from "react";
import { currencies,Currency ,TripType} from "../types/TripForm";
import FormError, {type formError } from "./FormError";

export default function TripForm(){
  const inputStyle="w-full rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-3 text-[#1E293B] placeholder:text-[#94A3B8] outline-none focus:ring-2 focus:ring-[#DBEAFE] focus:border-[#3B82F6]";
 const [tripVal,setTripVal]=useState("")
  const [destination,setDestination]=useState("")

 const [budgetInfo,setBudgetInfo]=useState<Currency>("INR");
 const [tripPerson,setTripPerson]=useState<TripType|('')>('');
  const [error,setError]=useState<{ trip_name?: string; vacation?: string }>({});
 
  function handleFormSubmit(event:React.FormEvent<HTMLFormElement>) {
  event.preventDefault()
 const newError:{ trip_name?: string; vacation?: string } ={}
  if(!tripVal.trim()) newError.trip_name="title is required"
  

  if(!destination.trim()) newError.vacation="destination is required"
    setError(newError)

    if(Object.keys(newError).length>0) return;
  
  setError({})
  setTripVal("")
  setDestination("")
  console.log("Form submitted without reload");
}

 const handleOpt=(curr:string)=>{
   if(currencies.includes(curr as Currency)){
      setBudgetInfo(curr as Currency)
      console.log(curr)
   }
  }


 
 return(
        <div className="mx-auto max-w-3xl rounded-2xl bg-white rounded-2xl border border-slate-100 shadow-sm m-12 p-10">
          <form onSubmit={handleFormSubmit}>
           {/* basic info */}
            <section className="mb-8">
                <h2 className="font-semibold text-[#1f3a5f]">01 THE BASICS </h2>
             <p className="text-sm text-[#374151] py-2"> Tell us where your adventure begins.</p>
            <div className="mt-5 space-y-4">
                <div>
             <label className="mb-2 block text-sm font-semibold">Trip Name</label>

            <input type="text" placeholder="e.g. Summer in Bali" className={inputStyle} name="trip_name" value={tripVal} onChange={(e)=>setTripVal(e.target.value)}/>
            {error?.trip_name && <FormError message={error.trip_name}/>}
            </div>
            <div>
            <label className="mb-2 block text-sm font-semibold">
              Destination
            </label>
            <input type="text" placeholder="Search a city or destination" className={inputStyle} name="vacation" value={destination} onChange={(e)=>setDestination(e.target.value)} />
                        {error?.vacation && <FormError message={error.vacation}/>}

          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
            <label className="mb-2 block text-sm font-semibold">
              Start Date (Optional)
            </label>
            <input type="text" placeholder="Search a city or destination" className={inputStyle} />
            </div>
            <div>
            <label className="mb-2 block text-sm font-semibold">
              End Date (Optional)
            </label>
            <input type="text" placeholder="Search a city or destination" className={inputStyle} />
            </div>
            </div>
            </div>
            </section>
            <section className="mb-8">
        <h2 className="font-semibold text-[#1f3a5f]">
          02 — WHO'S GOING?
        </h2>

        <p className="py-2 text-sm text-[#374151]">
          Every great journey has its company.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Number of Travellers
            </label>
            <input type="number" min="1" placeholder="e.g. 2" className={inputStyle} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Travel Type (Optional)
            </label>
            <select className={inputStyle} value={tripPerson} onChange={(e)=>setTripPerson(e.target.value as TripType)}>
              <option value="" disabled>Select travel type</option>
              <option value="solo">Solo</option>
              <option value="couple">Couple</option>
              <option value="friends">Friends</option>
              <option value="family">Family</option>
            </select>
          </div>
        </div>
      </section>

      {/* BUDGET */}
      <section className="mb-8">
        <h2 className="font-semibold text-[#1f3a5f]">
          03 — SET YOUR BUDGET
        </h2>

        <p className="py-2 text-sm text-[#374151]">
          Plan your spending before you go.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Total Budget
            </label>
            <input type="number" min="0" placeholder="Enter your estimated budget" className={inputStyle} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Currency
            </label>
            <select className={inputStyle} value={budgetInfo} onChange={(e)=>handleOpt(e.target.value)}>
              
             <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="JPY">JPY (¥)</option>
              <option value="AED">AED (د.إ)</option>
              <option value="THB">THB (฿)</option>
              <option value="CAD">CAD (C$)</option>
              <option value="AUD">AUD (A$)</option>
              <option value="SGD">SGD (S$)</option>
            </select>
             </div>

        </div>
      </section>
      <button className="bg-[#1f3a5f] text-[#fff] rounded-2xl p-2">submit</button>
      </form>
        </div>
    )
}