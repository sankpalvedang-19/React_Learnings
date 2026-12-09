import React from "react";
import { useForm } from "react-hook-form";

const RHF = () => {

  console.log("RHF Rendering");
  


  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();


  const formSubmit= (data)=>{
      console.log(data)
      reset();
  }


  return (
    <div className="w-80">
      <form
      onSubmit={handleSubmit((formSubmit))}
      className="bg-white rounded flex flex-col p-6 w-80 gap-5">
        <input
        {...register("product name")}
          className="p-2 border border-gray-500 rounded"
          type="text"
          placeholder="Product name"
        />
        <input
        {...register("price")}
          className="p-2 border border-gray-500 rounded"
          type="text"
          placeholder="Product Price"
        />
        <span>Enter Category: </span>
        <input
        {...register("category")}
          className="p-2 border border-gray-500 rounded"
          type="text"
          placeholder="category"
        />
        <input
        {...register("image")}
          className="p-2 border border-gray-500 rounded"
          type="url"
          placeholder="image"
        />
        <button className="p-2 bg-blue-600 text-white rounded">CREATE</button>
      </form>
    </div>
  );
};

export default RHF;
