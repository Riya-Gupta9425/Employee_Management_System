import { useContext ,useState} from "react";
import { AuthContext } from "../context/AuthProvider.jsx";

function AllTask() {
    const [userData,setUserData]=useContext(AuthContext);
    
  return (
    <div className='bg-black p-5 rounded mt-5 h-100 w-screen ml-[-40px]'>
        <div className='bg-red-400 py-2 mb-2 px-4 flex justify-between'>
            <h2 className="w-1/7  p-5 ">Employee Name</h2>
            <h3 className="w-1/5 p-5">New Task</h3>
            <h3 className="w-1/5  p-5">Active Task</h3>
            <h3 className="w-1/5  p-5">Completed Task</h3>
            <h3 className="w-1/5 p-5">Failed Task</h3>
        </div>
       
       
      <div className=""> 
        {userData.map(function(elem,idx){
        return <div key={idx} className='border-2 border-green-500 bg-black-400 py-2 mb-2 px-17 flex justify-between w-full gap-3'>
            <h2 className="w-1/7 text-red-600">{elem.firstName}</h2>
            <h3 className="w-1/5 text-blue-600">{elem.taskCounts.newTask}</h3>
            <h3 className="w-1/5 text-yellow-600">{elem.taskCounts.active}</h3>
            <h3 className="w-1/5 text-white-600">{elem.taskCounts.completed}</h3>
            <h3 className="w-1/5 text-red-600">{elem.taskCounts.failed}</h3>
        </div>
       })}</div>
       
       
       
    </div>
  )
}
export default AllTask;