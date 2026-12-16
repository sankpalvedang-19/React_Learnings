import React, {useState} from "react";
import { useForm } from "react-hook-form";
import {nanoid} from 'nanoid'

const Form = ({updatedData, setToggle, setUsers, users }) => {



  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange", 
    defaultValues: updatedData
  });


  let formSubmit  =  (data)=>{
    if(updatedData){
     
      setUsers((prev)=>{
        return prev.map((val)=>{
          return val.id === updatedData.id ? {...data} : val;
        })
        localStorage.setItem("users", JSON.stringify(data))
      })

      

    }else{
      let arr = [...users, {...data, id:nanoid()}];
    setUsers(arr)
    localStorage.setItem("users", JSON.stringify(arr))
    }
    reset()
  }
console.log('in form, userdata is :',users)
  return (
    <div className="flex flex-col items-center   gap-6">
      <h1 className="text-2xl font-semibold">Create User</h1>
      <form
        onSubmit={handleSubmit(formSubmit)}
        className="w-70 flex flex-col gap-3 p-6 border-2 bg-gray-700 text-white border-gray-500 rounded-xl"
      >
        <input
          {...register("name",{
            required:"Name is required"
          })}
          className="p-2 rounded outline-0 border border-gray-300"
          type="text"
          placeholder="Name"
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p> }
        <input
          {...register("email",{
            required:"Email is required",
            pattern:{
                value:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message:"Enter a valid email address",
            }
          })}
          className="p-2 rounded outline-0 border border-gray-300"
          type="email"
          placeholder="Email"
        />
        {errors.email && <p className="text-red-500">{errors.email.message}</p> }

        <input
          {...register("mobile",{
            required:"phone no is required",
            minLength:{
                value: 10,
                message: "Minimum 10 digits are required",
            },
            maxLength:{
                value:10,
                message:"Maximum 10 digits are required "
            }
          })}
          className="p-2 rounded outline-0 border border-gray-300"
          type="number"
          placeholder="Mobile no."
        />
        {errors.mobile && <p className="text-red-500">{errors.mobile.message}</p> }

        <input
          {...register("image",{
            required:"Image URL is required"
          })}
          className="p-2 rounded outline-0 border border-gray-300"
          type="url"
          placeholder="Image Link"
        />
        {errors.image && <p className="text-red-500">{errors.image.message}</p> }

        <button className="p-2 pl-5 pr-5 bg-blue-600 text-white font-medium cursor-pointer rounded">
          Add User
        </button>
      </form>
      <button
        className="p-2 pl-5 pr-5 bg-blue-600 text-white font-medium cursor-pointer rounded"
        onClick={() => setToggle((prev) => !prev)}
      >
        Show User
      </button>
    </div>
  );
};

export default Form;
