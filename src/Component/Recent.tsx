interface props{
    title:string
    message:string
    time:string
}


const Resumes = ({ title,message, time }:props) => (
  <div className="p-4 rounded-lg shadow cursor-default max-w-[80%] bg-blue-100 text-blue-900 self-end ml-auto">
    <div className="flex justify-between items-center mb-1">
      <span className="font-semibold">{title}</span>
      <span className="text-xs text-gray-500">{time}</span>
    </div>
    <p className="text-sm whitespace-pre-wrap">{message}</p>
  </div>
);

export default Resumes;
