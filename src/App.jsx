import { useState } from 'react'
import './App.css'
import TaskItem from './componenets/TaskItem'
import Done from './componenets/Done'

function App() {
  
   const[newTask ,setNewTask] =useState("")
   const[myTasks,setMyTasks] = useState(["writing Notes " ,"Reading Book" ,"Attending Class"])
   const[completedTasks, setCompletedTasks] = useState([]);
   function handleInput(e){
   
   let newValue = e.target.value;
   setNewTask(newValue);
    
   
   }

   function addTask(){
  
   setMyTasks(prev=>[...prev,newTask]);
   console.log(myTasks);
   setNewTask("");
   }


   function deleteTask(taskname){
    let AfterDeletion = myTasks.filter(x=>x !=taskname);
    setMyTasks(AfterDeletion);
   }
   
   function CompleteTask(taskname){
     let completedTask = myTasks.filter(x =>x == taskname);
     let  AfterFiltering = myTasks.filter(x=>x !=taskname);
      setMyTasks(AfterFiltering);
     setCompletedTasks(prev=>[...prev,completedTask[0]]);
     console.log("completed Tasks :",completedTasks)
   }
    
  return (
<div className="main-body d-flex align-items-center justify-content-center">
<div className="todo-list-mainDiv">
 <h3 className='h3'>My Todo List</h3>

 <div>
  <div className='todo-task-inputDiv'>
 <div className="form-floating w-75">
  <input type="text" className="form-control" id="floatingInput" placeholder="ToDo Task" onChange={(e)=>{
    handleInput(e)
  }} value={newTask}/>
  <label htmlFor="floatingInput">ToDo Task</label>
</div>
  <button  className="btn btn-primary btn-sm w-25 " id='add-button' onClick={()=>{
    addTask();
  }} >Add</button>
  </div>
    <h6 className='h6'> To be Completed</h6>
  <ul className='Task-list d-flex flex-column row-gap-2'>
  {
    myTasks.map((task, index)=>
      <TaskItem TaskName={task} key={index} deleteTask={deleteTask}  CompleteTask={CompleteTask} text1="complete" text2 ="delete"/>
    )
  }
 
    
  </ul>
   <h6 className='h6'> Completed</h6>
  <ul className='Task-list d-flex flex-column row-gap-2'>
  {
    completedTasks.map((task, index)=>
     <Done  TaskName={task}/>
    )
  }
 
    
  </ul>
 </div>
</div>
</div>
  )
}

export default App
