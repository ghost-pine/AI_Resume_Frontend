import { Input } from "../Component/Input";
import { useNavigate } from "react-router-dom";
import { signin } from "../services/api";
import { setEmail, setPassword } from "../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useState } from "react";

const SignIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [clickCount, setclickCount] = useState(0);
  const email = useSelector((state: RootState) => state.auth.email);
  const password = useSelector((state: RootState) => state.auth.password);
  const isauthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  const handleSignIn = () => {
    signin(email, password, dispatch);
    setclickCount((precount) => precount + 1);
    if (clickCount + 1 === 2) {
      if (isauthenticated) {
        navigate("/generate");
      } else navigate("/signup");
    }
  };
  const sendemail = (email: string) => {
    dispatch(setEmail(email));
  };
  const sendpassword = (password: string) => {
    dispatch(setPassword(password));
  };
  return (
    <>
      <div className="flex justify-center w-screen h-screen bg-[#F5F5F5]">
        <div className="flex flex-col items-center self-center w-[500px] h-[500px] bg-white shadow-2xl rounded-[10px]">
          <div className="mt-8 mb-[55px] w-full text-black text-[30px] text-center">
            <b>Sign In</b>
          </div>
          <Input
            onChange={sendemail}
            type="email"
            width="w-[80%]"
            height="30px"
            placeholder="Email"
          />
          <Input
            onChange={sendpassword}
            type="password"
            width="w-[80%]"
            height="30px"
            placeholder="Password"
          />
          <div
            onClick={handleSignIn}
            className="mt-12 w-[80%] h-[60px] text-[15px] bg-[#4299E1] px-5 py-4 my-3 inline-block rounded-lg font-['Poppins'] text-center text-white cursor-pointer"
          >
            <b>Sign In</b>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignIn;
