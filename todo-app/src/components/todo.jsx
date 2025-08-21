import { useState } from "react";

const Todo = ({task, onAdd}) => {
    const [title, setTitle] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ title });
    setTitle("");
}
 return (
   <div className="flex flex-col justify-center items-center gap-5">
     <div className="bg-white/20 backdrop-blur-md flex flex-col justify-center items-center px-20 py-10 gap-5 rounded-xl border-1 border-zinc-100">
       <h1 className="text-3xl text-white font-semibold tracking-tight">
         Todo Task's
       </h1>
       <ul className="flex flex-col gap-2">
         {task.map((item) => (
           <li
             className="bg-white px-30 rounded-md text-xl font-semibold"
             key={item.id}
           >
             {item.title}
           </li>
         ))}
       </ul>
     </div>
     <form className="flex gap-10" action="#" onSubmit={handleSubmit}>
       <input
         className="bg-zinc-300 px-4 py-2 rounded-md w-70 focus:outline-none"
         type="text"
         value={title}
         placeholder="Add a new task"
         onChange={(e) => setTitle(e.target.value)}
       />
       <button type="submit" className="text-md text-white font-semibold bg-gradient-to-r from-blue-300 to-blue-600 backdrop-blur-md rounded-md px-5">Add</button>
     </form>
   </div>
 );
}

export default Todo;