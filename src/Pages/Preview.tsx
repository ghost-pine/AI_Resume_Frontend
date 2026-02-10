import type { RootState } from "../redux/store"; // Adjust based on your store setup
import { useSelector } from "react-redux";
import { useState } from "react";
import Loading from "../Component/Loading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { useEffect } from "react";


const Preview = () => {
  const preview = useSelector((state: RootState) => state.preview.preview);
    
  const [loading, setloading] = useState(false);

  useEffect(() => {
    if (preview) setloading(true);
  }, [preview]);



  const downloadResume = () => {
    const blob = new Blob([preview], { type: "application/msword" });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "resume.doc"); // Set the file name

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="w-screen flex justify-center p-[50px] px-[300px]">
        <div className={`${loading ? "hidden" : ""}`}>
          <Loading />
        </div>
        <div className={`${loading ? "" : "hidden"}`}>
          <FontAwesomeIcon
            icon={faCheck}
            className="text-[300px] text-blue-300"
          />
        </div>
      </div>
      <div className="flex justify-center mt-4">
        <button
          onClick={downloadResume}
          className={`${loading ? "" : "hidden"} bg-indigo-600 text-black py-2 px-4 rounded hover:bg-indigo-500`}
        >
          Download Resume
        </button>
      </div>
    </>
  );
};

export default Preview;
