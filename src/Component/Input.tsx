interface props{
    width:string
    height:string
    placeholder:string
    type?:string
    onChange?:(value: string) => void;
}

export const Input = ({width,height,placeholder,type,onChange}:props) => {
    return (
        <>
        <input onChange={(event)=>onChange?onChange(event.target.value):{}}  type={`${type}`} placeholder={placeholder} className={`${width} ${height} px-5 py-4 my-3 inline-block border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-700 text-base font-['Poppins']`}/>
        </>
    )
}