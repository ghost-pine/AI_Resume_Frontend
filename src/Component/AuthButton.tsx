import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface LoginButtonProps {
  path:string 
  letter:string
}

const AuthButton: React.FC<LoginButtonProps> = ({ path,letter}) => {
    const navigate = useNavigate();
  return (
    <div
      onClick={() => {
        navigate(path);
      }}
      className={`
        bg-blue-600
        text-white
        font-'sans-serif'
        px-8 py-2
        rounded-full
        shadow-md 
        transition-all
        duration-300 
        ease-in-out 
        hover:cursor-pointer
        hover:bg-blue-400 
        hover:text-white 
        focus:outline-none 
        focus:ring-4 
        focus:ring-blue-300 
        mt-1
        text-center
        ml-2
      `}
    >
      {letter}
    </div>
  );
};

export default AuthButton;