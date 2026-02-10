import { useEffect, useState } from "react";
import { Input } from "./Input";
import type { WorkHistoryItem } from "../redux/slices/resumeslice";

interface props{
  Number:number,
  handleChange:(id:number, history:WorkHistoryItem) => void
}

const HistoryForm = ({Number, handleChange}:props) => {


  const [formData,setFormData] = useState<WorkHistoryItem>({
    Company:"",
    StartPeriod:"",
    EndPeriod:"",
    Number:Number
  })
  
  const handleInputChange = (field:string) => (value:string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  useEffect(() => {
    handleChange(formData.Number, formData)
  },[formData])

  
  return (
    <>
      <div className="border-gray-300 bg-gray-100 border-2 rounded-[20px] w-70% p-[30px] h-auto mt-4">
        <div>
          <div className="text-[15px]">Company</div>
          <Input onChange={handleInputChange('Company')} width="w-[100%]" height="h-[30px]" placeholder="-----" />
        </div>
        <div className="grid grid-cols-2 gap-5 ">
          <div>
            <div className="text-[15px]">Start Period</div>
            <Input
              onChange={handleInputChange('StartPeriod')}
              width="w-[100%]"
              height="h-[30px]"
              placeholder="-----"
              type="date"
            />
          </div>
          <div>
            <div className="text-[15px]">End Period</div>
            <Input
              onChange={handleInputChange('EndPeriod')}
              width="w-[100%]"
              height="h-[30px]"
              placeholder="-----"
              type="date"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default HistoryForm;
