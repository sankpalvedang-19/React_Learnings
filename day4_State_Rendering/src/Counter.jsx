import React from 'react'
import { useState } from 'react'

const Counter = () => {

    let [count, setCount] = useState(0)

  return (
    <div>
        <br /><br />
        <h1>Count is {count}</h1>
        <button onClick={()=>{
            // setCount(count+1);
            // setCount(count+1);
            // setCount(count+1);
            //jab aap same set f() ko 1 hi function ke andar multiple baar call karte ho tab ek term on ho jata hai jiska naam hai batching, jo same setfunction calls ko batch kar deta hai, like ek dabbe mai dal ke ek baar execute kar deta hai

            setCount((prev)=> prev + 1);
        }}>Increment</button>
    </div>
  )
}

export default Counter