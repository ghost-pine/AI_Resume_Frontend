import { useDispatch } from "react-redux"
import { addWorkHistory } from "../redux/slices/resumeslice";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

interface props{
    letter:string;
    onClick:() => void;
}

const AddButton = ({letter, onClick}:props) => {
    const dispatch = useDispatch();
    const WorkHistories = useSelector((state:RootState) => state.resume.WorkHistory)
    return (
        <>
        <div onClick={onClick} className="w-[250px] hover:cursor-pointer active:shadow-2xs bg-[#2563EB] mt-8 px-2 py-2 rounded-[10px] shadow-xl text-white text-center text-[20px]">{letter}</div>
        </>
    )
}

export default AddButton