interface props{
    background:string
}

export const Format = ({background}:props) => {
    return (
        <>
        <div className={`w-[350px] h-[250px] rounded-[10px] ${background} bg-[length:100%_100%] shadow-xl border-4 border-white hover:border-blue-400 active:border-blue-400`}> 
        </div>
        </>
    )
}