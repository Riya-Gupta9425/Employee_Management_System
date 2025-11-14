function CompleteTask({data}) {
  return (
    <div className='flex-shrink-0 h-[90%] w-[300px] bg-green-200 rounded-xl'>
       <div className='flex justify-between item-center '>
            <h3 className='m-3 bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
            <h4 className='m-3 text-base'>{data.taskDate}</h4>
        </div>
        <h2 className='text-xl mt-5 font-semibold '>{data.taskTitle}</h2>
        <p className="mt-3 text-sm">{data.taskDescription}</p>
       <div className="mt-2 bg-green-300 rounded-b-lg p-2 m-15">
        <button className="w-full">Complete</button>
       </div>
    
    </div>
  )
}
export default CompleteTask;