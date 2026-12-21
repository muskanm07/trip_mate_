import { CalendarCheck, Map, Wallet, type LucideIcon } from "lucide-react"

type WhyTripMate={
    subtitle:string,
    description:string,
    icon:LucideIcon
}

export const whyTripMate:WhyTripMate[]=[
    {
        subtitle:"Effortless Planning",
        description:"Organize your entire journey without juggling multiple apps.",
        icon:CalendarCheck
    },
    {
        subtitle:"Smart Budget Tracking",
        description:"Keep your travel expenses organized and stay within budget.",
        icon:Wallet
    },
    {
        subtitle:"Everything in One Place",
        description:"Your itinerary, destinations and travel details, all together.",
        icon:Map
    }

]