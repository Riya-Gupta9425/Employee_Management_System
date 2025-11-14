function AcceptTask({data}) {
  console.log(data.taskTitle);
  return (
    <div className='flex-shrink-0 h-[90%] w-[300px] p bg-yellow-400 rounded-xl'>
        <div className='flex justify-between item-center '>
            <h3 className='m-3 bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
            <h4 className='m-3 text-base'>{data.taskDate}</h4>
        </div>
        <h2 className='text-xl mt-5 font-semibold '>{data.taskTitle}</h2>
        <p className="mt-3 text-sm">{data.taskDescription}</p>
     <div className="flex justify-between mt-4">
        <button className="bg-green-500 py-1 px-2 text-sm">Mark as Completed </button>
        <button className="bg-red-500 py-1 px-2 text-sm">Mark as Failed </button>
     </div>
   
    </div>
  )
}
export default AcceptTask;