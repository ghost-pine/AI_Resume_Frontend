import { useDispatch } from "react-redux";
import AddButton from "../Component/AddButton";
import HistoryForm from "../Component/HistoryForm";
import { Input } from "../Component/Input";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useState } from "react";
import { setProfile } from "../redux/slices/resumeslice";
import { profile } from "../services/api";
import type {
  ResumeContent,
  WorkHistoryItem,
} from "../redux/slices/resumeslice";

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [clickCount, setclickCount] = useState(0);
  const resume = useSelector((state: RootState) => state.resume);
  const email = useSelector((state: RootState) => state.auth.email);

  const [formData, setFormData] = useState<ResumeContent>({ ...resume });

  const handleChange = (field: string) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddWorkHistory = () => {
    setFormData({
      ...formData,
      WorkHistory: [
        ...formData.WorkHistory,
        {
          Company: "",
          StartPeriod: "",
          EndPeriod: "",
          Number: formData.WorkHistory.length,
        },
      ],
    });
  };

  const handleChangeWorkHistory = (id: number, history: WorkHistoryItem) => {
    setFormData({
      ...formData,
      WorkHistory: formData.WorkHistory.map((item: WorkHistoryItem) => {
        if (item.Number === id) return history;
        else return item;
      }),
    });
  };
  return (
    <>
      <div className="flex flex-col align-center w-screen h-auto bg-[#F5F5F5] p-12">
        <div className="text-[30px] text-center">
          <b>Profile Input</b>
        </div>
        <div className="self-center flex flex-col w-[60%] h-auto shadow-2xl bg-white rounded-[30px] p-[50px]">
          <div className="underline text-[#1A3FAE] text-[25px]">
            <b>Personal Information</b>
          </div>
          <div className="mt-8 text-[20px]">Full Name</div>
          <Input
            onChange={handleChange("Name")}
            width="w-[100%]"
            height="h-[40px]"
            placeholder="Name"
          />
          <div className="mt-1 text-[20px]">Location</div>
          <Input
            onChange={handleChange("Location")}
            width="w-[100%]"
            height="h-[40px]"
            placeholder="City,Country"
          />
          <div className="mt-1 text-[20px]">Phone Number</div>
          <Input
            onChange={handleChange("Phone")}
            width="w-[100%]"
            height="h-[40px]"
            placeholder="+1 234 567 890"
          />
          <div className="mt-1 text-[20px]">Email Address</div>
          <Input
            onChange={handleChange("Gmail")}
            type = "email"
            width="w-[100%]"
            height="h-[40px]"
            placeholder="example@gmail.com"
          />
          <div className="mt-1 text-[20px]">Linkdin URL</div>
          <Input
            onChange={handleChange("Linkedin")}
            width="w-[100%]"
            height="h-[40px]"
            placeholder="http://linkdin.com/in/username"
          />
          <div className="underline mt-12 text-[#1A3FAE] text-[25px]">
            <b>Work History</b>
          </div>
          {formData.WorkHistory.map((WorkHistory, index) => (
            <HistoryForm
              key={index}
              Number={WorkHistory.Number}
              handleChange={(id: number, history: WorkHistoryItem) =>
                handleChangeWorkHistory(id, history)
              }
            />
          ))}
          <AddButton
            onClick={handleAddWorkHistory}
            letter="+ Add Work History"
          />
          <div className="underline mt-12 text-[#1A3FAE] text-[25px]">
            <b>Education</b>
          </div>
          <div className="w-70% p-[30px] h-auto bg-gray-100 grid grid-cols-2 gap-5 border-gray-300 border-2 rounded-[20px]">
            <div>
              <div className="text-[15px]">Degree</div>
              <Input
                onChange={handleChange("Degree")}
                width="w-[100%]"
                height="h-[30px]"
                placeholder="-----"
              />
            </div>
            <div>
              <div className="text-[15px]">University</div>
              <Input
                onChange={handleChange("University")}
                width="w-[100%]"
                height="h-[30px]"
                placeholder="-----"
              />
            </div>
            <div>
              <div className="text-[15px]">Start Period</div>
              <Input
                onChange={handleChange("StartPeriod")}
                width="w-[100%]"
                height="h-[30px]"
                placeholder="-----"
                type="date"
              />
            </div>
            <div>
              <div className="text-[15px]">End Period</div>
              <Input
                onChange={handleChange("EndPeriod")}
                width="w-[100%]"
                height="h-[30px]"
                placeholder="-----"
                type="date"
              />
            </div>
          </div>
          <div
            onClick={() => {
              dispatch(setProfile(formData));

              setclickCount(precount => precount + 1)
              if (clickCount + 1 === 2) {

                profile(resume, email);


                navigate("/sign");
              }
            }}
            className="self-center bg-green-400 w-[90%] text-center hover:cursor-pointer mt-8 shadow-xl active:shadow-none text-white text-2xl py-4 rounded-[15px]"
          >
            Save profile
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
