import { StaticImport } from "next/dist/shared/lib/get-img-props"

 
 type DestinationCards={
    title:string,
    subtitle:string,
    description:string,
    image?: string|StaticImport
 }
 export const destinationCards:DestinationCards[]=[
    {
        title:"Kyota, Japan 🇯🇵",
        subtitle:"Culture • Temples • Cherry Blossoms",
        description:"Where ancient traditions meet breathtaking beauty",
        image:"https://images.pexels.com/photos/5220043/pexels-photo-5220043.jpeg"

    },
    {
        title:"Manali, India 🇮🇳",
        subtitle:"Mountains • Adventure • Nature",
        description:"Chase mountain views and wake up somewhere beautiful.",
        image:"https://images.pexels.com/photos/28488400/pexels-photo-28488400.jpeg"

    },
    {
        title:"Bali, Indonesia 🇮🇩",
        subtitle:"Beaches • Wellness • Tropical",
        description:"Slow mornings, golden sunsets, and endless blue.",
        image:"https://images.pexels.com/photos/7057971/pexels-photo-7057971.jpeg"

    }
 ]