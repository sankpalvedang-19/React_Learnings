import Comp1 from './components/Comp1'
import Comp2 from './components/Comp2'
import Comp3 from './components/Comp3'
import Comp4 from './components/Comp4'
import {React, useState} from "react";

const TestComponents = () => {

    const [data, setData] = useState("This is a central data")

  return (
    <div>
      <h1>All Components</h1>
      <Comp1 />
    </div>
  )
}

export default TestComponents
