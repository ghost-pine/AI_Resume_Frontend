interface props{
    src:string
}

const RandomUser = ({src}:props) => {
    return (
        <>
        <div  className={`${src} bg-[length:100%_100%] w-[32px] h-[32px] rounded-full ml-2`}></div>
        </>
    )
}

export default RandomUser;