import { useState, useEffect } from "react";
import Mark from "../Component/Mark";
import AuthButton from "../Component/AuthButton";
import RandomUser from "../Component/RandomUser";
import Card from "../Component/Card";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import Card_border from "../Component/Card_boder";

const Start = () => {
  const l: string = "{ Trusted by 5M+ users worldwide }";
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Stand Out. Get Noticed. Land Your Dream Job.";

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText(fullText.slice(0, currentIndex + 0.5));
        setCurrentIndex(currentIndex + 0.5);
      }, 50);
      return () => clearTimeout(timer);
    } else {
  
      const resetTimer = setTimeout(() => {
        setDisplayText("");
        setCurrentIndex(0);
      }, 2000); 
      return () => clearTimeout(resetTimer);
    }
  }, [currentIndex, fullText]);

  return (
    <>
      <div className="w-screen h-auto pt-[150px] bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(#1E90FF_1px,transparent_1px),linear-gradient(90deg,#1E90FF_1px,transparent_1px)] bg-[size:40px_40px] opacity-30"></div>

        <div className="fixed flex justify-between w-full h-[65px] shadow-md bg-white top-0 z-50">
          <Mark />
          <div className="flex justify-between items-center pr-6">
            <AuthButton path="/sign" letter="Log in" />
            <AuthButton path="/signup" letter="Sign Up" />
          </div>
        </div>

        <div className="relative z-10 w-full flex flex-col content-center">
          <div className="flex justify-center items-center">
            <div className="flex items-center bg-white rounded-full px-6 py-3 shadow-sm border border-[#1E90FF]">
              <div className="flex">
                <RandomUser src="bg-[url(user1.jpg)]" />
                <RandomUser src="bg-[url(user2.jpg)]" />
                <RandomUser src="bg-[url(user3.jpg)]" />
                <RandomUser src="bg-[url(user4.jpg)]" />
                <RandomUser src="bg-[url(user5.jpg)]" />
              </div>
              <div className="text-[#1E90FF] ml-8 font-medium">{l}</div>
            </div>
          </div>

          <div className="text-black text-[25px] text-center mt-8 font-light">
            Build Your Resume with AI-Powered Precision
          </div>
          <div className="self-center text-[#1E90FF] lg:text-[80px] sm:text-[50px] text-center font-sans min-h-[200px] w-[90%]">
            {displayText}
            <span className="animate-pulse">|</span>
          </div>
          <div className="text-[15px] text-black font-sans text-center mt-8">
            Join millions who have crafted perfect resumes effortlessly using AI
            Resume.
            <br />
            Create tailored resumes instantly, optimize for ATS, and boost
            <br />
            your chances of success.
          </div>

          <div className="mt-16 mb-12 text-[#1E90FF] text-[30px] text-center font-bold">
            Why Choose AI Resume?
          </div>

          <div className="self-center w-[70%]">
            <div className="grid grid-cols-2 max-[1013px]:grid-cols-1 max-[1013px]:h-[200px] gap-8 self-center w-full h-[250px]">
              <div className="transition-transform duration-300 hover:scale-105">
                <Card
                  icon={faCircleCheck}
                  title="AI-Powered Suggestions"
                  content="Get smart recommendations to improve your resume content and format."
                />
              </div>
              <div className="transition-transform duration-300 hover:scale-105">
                <Card
                  icon={faCircleInfo}
                  title="ATS Optimized"
                  content="Ensure your resume passes automated filters used by recruiters worldwide."
                />
              </div>
            </div>
            <div className="self-center w-full transition-transform max-[1013px]:mt-[300px] duration-300 hover:scale-105">
              <Card
                icon={faUser}
                title="Easy to Use"
                content="Intuitive interface that lets you build resumes quickly without hassle."
              />
            </div>
          </div>

          <div className="mt-16 mb-12 text-[#1E90FF] text-[30px] text-center font-bold">
            How It Works
          </div>

          <div className="self-center w-[60%]">
            <div className="grid grid-cols-2 gap-8 self-center max-[917px]:grid-cols-1 w-full h-[250px]">
              <div className="transition-transform duration-300  hover:scale-105">
                <Card_border
                  letter={1}
                  content="Get smart recommendations to improve your resume content and format."
                />
              </div>
              <div className="transition-transform duration-300 hover:scale-105">
                <Card_border
                  letter={2}
                  content="Let AI analyze and generate optimized resume drafts."
                />
              </div>
            </div>
            <div className="self-center w-full transition-transform max-[917px]:mt-[200px] duration-300 hover:scale-105">
              <Card_border
                letter={3}
                content="Customize, download, and start applying confidently."
              />
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16 w-full h-24 bg-[#1E90FF]">
          <div className="content-center text-white text-[15px] text-center">
            © 2025 AI Resume. All rights reserved.
          </div>
        </div>
      </div>
    </>
  );
};

export default Start;
