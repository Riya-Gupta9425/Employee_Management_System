import { useState,useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

function CreateTask() {

   const [userData,setUserData]=useContext(AuthContext);


  const[taskTitle,setTaskTitle]=useState('')
  const[taskDescription,setTaskDescription]=useState('')
  const[taskDate,setTaskDate]=useState('')
  const[asignTo,setAsignTo]=useState('')
  const[category,setCategory]=useState('')

  const [newTask,setNewTask]=useState({})

  const submitHandler=(e)=>{
    e.preventDefault();

    const newTask={
      taskTitle,
      taskDescription,
      taskDate,
      category,asignTo,
      active:false,
      newTask:true,
      failed:true,
      completed:false
    }
  
    const data=userData;
   

    data.forEach(function(elem){

      if(asignTo==elem.firstName){
        elem.tasks.push(newTask)
        elem.taskCounts.newTask=elem.taskCounts.newTask+1;
      }
    })

    setUserData(data);
    console.log(data);


    setTaskTitle('')
    setCategory('')
    setAsignTo('')
    setTaskDate('')
    setTaskDescription('')
 
  };
  return (
   <div className="w-full mt-10  bg-gray-700">
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} 
        className="flex  w-full items-start justify-between bg-gray-900 text-white">
           
            <div className="w-[45%]">
                <div>
                   <h3 className="p-2">Task Title</h3>
            <input value={taskTitle}
               onChange={(e)=>{
                setTaskTitle(e.target.value)
               }} type="text" placeholder="Enter task title" className=" border-[1px] w-full p-3 mb-4"/></div>
                 <div>
                <h3 className="p-2">Date</h3> 
            <input 
             value={taskDate}
               onChange={(e)=>{
                setTaskDate(e.target.value)
               }}
            
            type="date" className="border-[1px] w-full p-3  mb-5"/>
            </div>
           <div>
             <h3 className="p-2">Assign to</h3>
            <input
            value={asignTo}
               onChange={(e)=>{
                setAsignTo(e.target.value)
               }}
            type="text" placeholder='employ name' className="border-[1px]"></input></div>
            <div className="mt-2"><h3 className="p-2">Category</h3>
            <input 
            value={category}
               onChange={(e)=>{
                setCategory(e.target.value)
               }}
            
            type="text" placeholder='design,dev,etc' className="border-[1px]"></input></div>
           
           
           
            </div>
          <div className="w-2/5 flex flex-col items-start">
            <div className="w-1/2"><h3>Description</h3>
            <textarea
            value={taskDescription}
               onChange={(e)=>{
                setTaskDescription(e.target.value)
               }}
            
            placeholder="Enter task description" className="mt-4 h-44 w-60 p-3 mb-5 border-[1px]"/></div>
            <button className='text-black bg-green-300 hover:bg-green-700 w-60'>Create Task</button>
         </div>
        </form>
      </div>
        
  );
}
export default CreateTask;