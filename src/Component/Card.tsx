import type { IconDefinition } from "@fortawesome/fontawesome-svg-core"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface Props{
    icon:IconDefinition
    title:string
    content:string
}

const Card:React.FC<Props> = ({icon,title,content}) => {
    return (
        <>
        <div className="flex w-full h-[220px] bg-[#F0F5FF] flex-col content-center shadow-xl rounded-[20px] p-12">
            <FontAwesomeIcon icon={icon} className=" self-center text-blue-500 text-[35px]"/>
            <div className="mt-4 text-center text-blue-800 text-[18px]">{title}</div>
            <div className="mt-8 text-center text-blue-500 text-[15px]">{content}</div>
        </div>
        </>
    )
}

export default Card;