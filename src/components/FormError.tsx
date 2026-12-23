
export type formError={
    field?:string
    message?:string
}
export default function FormError({message}:formError){
    if(!message?.trim()) return null

    return(
        <div className="text-xs text-red-500">{message}
        
        </div>
        
    )
}