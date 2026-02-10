interface Props {
  letter:number
  content: string;
}

const Card_border: React.FC<Props> = ({ letter, content }) => {
  return (
    <>
      <div className="flex w-full h-[180px] bg-white flex-col items-center border-2 border-blue-500 rounded-[20px] p-8 ">
        <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-base">
            {letter}
        </div>
        <div className="mt-8 text-center text-[15px] text-blue-500">{content}</div>
      </div>
    </>
  );
};

export default Card_border;
