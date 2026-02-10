import { Input } from "./Input"

const EducationForm = () => {
    return (
        <>
        <div className="w-70% p-[30px] h-auto bg-gray-100 grid grid-cols-2 gap-5 border-gray-300 border-2 rounded-[20px]">
            <div>
              <div className="text-[15px]">Degree</div>
              <Input width="w-[100%]" height="h-[30px]" placeholder="-----" />
            </div>
            <div>
              <div className="text-[15px]">University</div>
              <Input width="w-[100%]" height="h-[30px]" placeholder="-----" />
            </div>
            <div>
              <div className="text-[15px]">Start Period</div>
              <Input
                width="w-[100%]"
                height="h-[30px]"
                placeholder="-----"
                type="date"
              />
            </div>
            <div>
              <div className="text-[15px]">End Period</div>
              <Input
                width="w-[100%]"
                height="h-[30px]"
                placeholder="-----"
                type="date"
              />
            </div>
          </div>
        </>
    )
}

export default EducationForm