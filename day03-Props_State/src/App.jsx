import React, { useState } from 'react'
import Contact from './Contact'

const App = () => {

  let [count, setCount] = useState(0)
  
  // useState is a Hook, 
  // useState mai 2 chize hai [state, setState] = useState()
  // 1. State -> Actual Data
  // 2 setState -> 1. Function jo state ko update karta hai
  //               2. Pure app(app ny parent component, aur app hi hai isliye) ko rerender karta hai, || rerender ka definition niche hai

  // agar same value hai same hi value apply karne laga hai, toh woh rerender nahi hoga kyuki value same hi hai

  return (
    <div>
      <h1>Count is - {count}</h1>
      <button onClick={()=>{
        setCount(count + 1);

      }}>Increment</button>



      {/* A thing to note this html thing in return or anything we build in react is going to be a Virtual DOM, so eventually we cannot select any tag in virtual dom like we would use to do in DOM part,
        We can only select real DOM elements, nor the Virtual DOM elements that were never existed nor they are the same as real DOM

        Try to select button with any id or class and using the document.queryselector() method and will get a error in console
      */}
    </div>
  )
}

export default App

// reload -> Pura zero se start hona

// rerender -> Sirf refresh hona, Data reset ny hoga