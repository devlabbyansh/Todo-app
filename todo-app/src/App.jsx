import { useState } from 'react'
import LightRays from './components/LightRays'
import Todo from './components/todo';
function App() {
  const [task, settask] = useState([
    {id:1, title: "task1"},
    {id:2, title: "task2"},
    {id:3, title: "task3"},
  ]);

  const addTask = (newtask) => {
    settask([...task, {id: Date.now(), ...newtask}]);
  }

  return (
    <>
      <div className="w-full h-screen bg-black flex justify-center items-center">
        <div className='w-full h-screen relative'>
          <LightRays
            raysOrigin="top-center"
            raysColor="#089aeeff"
            raysSpeed={1.5}
            lightSpread={0.8}
            rayLength={1.2}
            followMouse={true}
            mouseInfluence={0.1}
            noiseAmount={0.1}
            distortion={0.05}
            className="custom-rays"
          />
        </div>
        <div className='absolute z-10 flex justify-center items-center'>
          <Todo task={task} onAdd={addTask} />
        </div>
      </div>
    </>
  );
}

export default App
