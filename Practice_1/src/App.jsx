import { useState } from 'react'
import './App.css'

function App() {
  let [count, setCount] = useState(0);

  const increateValue = () =>{
    if(count===10){
      return;
    }
    setCount(count+1);
  }

  const decreaseValue = () =>{
    if(count===0){
      return;
    }
    setCount(count-1);
  }

  return (
    <div className='flex flex-col items-center justify-center black min-h-screen'>
    <div className='w-70 h-50 rounded-2xl flex flex-col items-center justify-center shadow-lg'>
      <h1 className='font-bold text-2xl text-black py-5'>Count:<span className='font-bold text-2xl text-blue-500'> {count}</span></h1>
      <div className='flex flex-row gap-10'>
        <div className=' border-2xl rounded-3xl px-4 py-1 bg-green-500 shadow-md text-white'>
      <button onClick={increateValue}>Increase</button>
      </div>
      <div className=' border-2xl rounded-3xl px-3 py-1 bg-red-500 shadow-md text-white'>
      <button onClick={decreaseValue}>Decrease</button>
      </div>
      </div>
    </div>
    
    </div>
  )
}

export default App
