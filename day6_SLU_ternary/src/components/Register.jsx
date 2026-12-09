import {React, useState} from 'react'

const Register= ({setToggle, setUsers}) => {

    const [formData, setFormData] = useState({
      name:"",
      email:"",
      password: "",
      image:""
    })
    

    const handleChange = (e)=>{
        let {name,value} = e.target;
        setFormData({...formData,[name]: value})
    }

    
    const handleSubmit = (e)=>{
      e.preventDefault();
        setUsers((prev)=>[...prev, formData])
        setFormData({
          name:"",
          email:"",
          password:"",
          image:""
        })
    }


  return (
    <div className="bg-white w-100 p-10 rounded flex flex-col gap-3">
      <h1>Register here </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3" action="">
        <input onChange={handleChange}
          value={formData.email}
          className="p-2 border border-gray-500 rounded"
          type="text"
          name="email"
          placeholder="Email"
        />
        <input onChange={handleChange}
        value={formData.name}
          className="p-2 border border-gray-500 rounded"
          type="text"
          name="name"
          placeholder="Name"
        />
        <input onChange={handleChange}
          value={formData.password}
          className="p-2 border border-gray-500 rounded"
          type="password"
          name="password"
          placeholder="Password"
        />
        <input onChange={handleChange}
          value={formData.image}
          className="p-2 border border-gray-500 rounded"
          type="url"
          name="image"
          placeholder="Image"
        />
        <button className="p-2 bg-blue-500 text-white rounded">Register</button>
      </form>
      <p>
        {" "}
        Already have an account?{" "}
        <span onClick={()=>{
            return setToggle((prev)=> !prev)
        }} className="text-blue-700 font-semibold cursor-pointer">
          Login here
        </span>
      </p>
    </div>
  )
}

export default Register