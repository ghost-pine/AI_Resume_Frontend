import { Input } from "../Component/Input";
import { useNavigate } from "react-router-dom";
import { signup } from "../services/api";
import { useDispatch, useSelector } from "react-redux";
import { setEmail, setPassword } from "../redux/slices/authSlice";
import type { RootState } from "../redux/store";

const SignUp = () => {
  const navigator = useNavigate();
  const dispatch = useDispatch();
  const sendemail = (email: string) => {
    dispatch(setEmail(email));
  };
  const sendpassword = (password: string) => {
    dispatch(setPassword(password));
  };
  const email = useSelector((state: RootState) => state.auth.email);
  const password = useSelector((state: RootState) => state.auth.password);
  return (
    <>
      <div className="flex justify-center w-screen h-screen bg-[#F5F5F5]">
        <div className="flex flex-col items-center self-center w-[500px] h-[550px] bg-white shadow-2xl rounded-[10px]">
          <div className="mt-8 mb-[55px] w-full text-black text-[30px] text-center">
            <b>Sign Up</b>
          </div>
          <Input width="w-[80%]" height="30px" placeholder="Name" />
          <Input
            onChange={sendemail}
            type = "email"
            width="w-[80%]"
            height="30px"
            placeholder="Email"
          />
          <Input
            type="password"
            onChange={sendpassword}
            width="w-[80%]"
            height="30px"
            placeholder="Password"
          />
          <div
            onClick={() => {
              signup(email, password, dispatch);
              navigator("/profile");
            }}
            className="mt-12 w-[80%] h-[60px] text-[15px] bg-[#4299E1] px-5 py-4 my-3 inline-block rounded-lg font-['Poppins'] text-center text-white cursor-pointer"
          >
            <b>Sign Up</b>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
