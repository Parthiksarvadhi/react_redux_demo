import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { increment, decrement } from "./store/slice/counterSlice"
import { useAppDisptach, useAppSelector } from "./store/hooks";

function App() {
  const count = useAppSelector((state) => state.Mycounter.value);
  const dispatch =useAppDisptach();

  return (
   <>
   <h1>hello
    
    </h1>
    <p>{count}</p>
   
 <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </>
  )
}

export default App
