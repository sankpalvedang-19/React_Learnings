// import React from 'react'
// import Card from './components/Card'
// import Contact from './components/Contact'
// import About from './components/About'

// const Web = () => {

//     let arr = [2,4,6,8,9,6,23,57,89,12,29]

//   return (
//     <div className='bg-amber-300 text-5xl'>

//     {
//         arr.map((elem, index)=>{
//             return <Card key={index}/>
//         })
//     }

//         <Card />
//     </div>
//   )
// }

// export default Web

import React from "react";
import { useState } from "react";

const Web = () => {
  const [formData, setformData] = useState({
    name: "",
    email: "",
    password: "",
  });

  console.log(formData);

  const handleChange = (e)=>{

    let {name,value} = e.target;

    setformData({...formData, [name]: value});

  }
  console.log(formData)

  return (
    <div className="bg-gray-400 h-screen flex flex-col gap-5 w-100">
      <input
        onChange={handleChange}
        className="border-2"
        type="text"
        placeholder="Name"
        name="name"
      />

      <input onChange={handleChange} className="border-2" type="text" placeholder="Email" name="email" />

      <input onChange={handleChange} className="border-2" type="text" placeholder="Password" name="password"/>
      <button className="border-2">Submit</button>


      <h1>This is name - {formData.name}</h1>
      <h1>This is email - {formData.email}</h1>
      <h1>This is password - {formData.password}</h1>
    </div>
  );
};

export default Web;

// Brute force -- Jitne input utne useState se input ka value lenge
