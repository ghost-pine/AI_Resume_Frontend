import { Input } from "../Component/Input";
import { Format } from "../Component/Format";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { generate } from "../redux/slices/Generateslice";
import { setGenerate } from "../redux/slices/Generateslice";
import type { RootState } from "../redux/store";
import { genertateResume } from "../services/api";
import { useNavigate } from "react-router-dom";

const Generate = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal, setmodal] = useState(false);
  const Modal = () => {
    setmodal(!modal);
  };

  const [clickCount, setclickCount] = useState(0);

  const Job = useSelector((state: RootState) => state.generate);

  const [formData, setFormData] = useState<generate>({ ...Job });

  const handleChange = (field: string) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <>
      <div
        className={`${
          modal ? "" : "hidden"
        } fixed flex justify-center w-screen h-screen`}
      >
        <div
          onClick={Modal}
          className="fixed w-screen h-screen bg-black opacity-[0.7]"
        ></div>
        <div className="fixed flex top-12 bg-white w-[65%] h-[85%] z-10 rounded-[20px]">
          <div className="w-[25%] border-r-2 border-gray-300 bg-white rounded-l-[10px]"></div>
          <div className="w-[75%] bg-white rounded-r-[10px]"></div>
        </div>
      </div>
      <div className="flex flex-col align-center w-screen h-screen overflow-y-scroll bg-[#F5F5F5] p-12">
        <div className="text-[30px] text-center">
          <b>Resume Generater</b>
        </div>
        <div className="self-center flex flex-col w-[70%] h-auto shadow-2xl bg-white rounded-[30px] p-[50px]">
          <div>
            <div className="flex justify-between underline text-[#1A3FAE] text-[25px]">
              <b>Job Title</b>
              <span
                onClick={Modal}
                className="text-[15px] hover:cursor-pointer hover:text-gray-300"
              >
                Recent resume
              </span>
            </div>
            <Input
              onChange={handleChange("JobTitle")}
              width="w-[100%]"
              height="h-[60px]"
              placeholder="Title"
            />
          </div>
          <div className="flex justify-around">
            <Format background="bg-[url(resume1.PNG)]" />
            <Format background="bg-[url(resume2.PNG)]" />
          </div>
          <div>
            <div className="underline mt-[50px] text-[#1A3FAE] text-[25px]">
              <b>Job Description</b>
            </div>
            <textarea
              onChange={(event) => {
                handleChange("JobDescription")(event.target.value);
              }}
              className={`w-full h-[500px] px-5 py-4 my-3 inline-block border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-700 text-base font-['Poppins']`}
            />
          </div>
          <div
            onClick={() => {
              dispatch(setGenerate(formData));
              setclickCount((precount) => precount + 1);
              if (formData) {
                genertateResume(Job, dispatch);

                if (clickCount + 1 === 2) {
                  navigate("/preview");
                }
              }
            }}
            className="self-center bg-green-400 w-[90%] text-center hover:cursor-pointer mt-8 shadow-xl active:shadow-none text-white text-2xl py-4 rounded-[15px]"
          >
            Next
          </div>
        </div>
      </div>
    </>
  );
};

export default Generate;
