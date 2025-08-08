import React from "react";

function TaskItem({TaskName,deleteTask,CompleteTask,text1,text2}){
    return(
        <>
 <li className='Task'>
      {TaskName}
      
      <div className='task-buttons w-30'>
        <button  className='btn btn-sm btn-success' onClick={()=>{CompleteTask(TaskName)}}>{text1}</button>
        <button  className='btn btn-sm btn-danger' onClick={()=>{deleteTask(TaskName)}}>{text2}</button>
      </div>
    </li>

        </>
    )
}



export default TaskItem;
