import React, { useState } from "react";

const Form = () => {
  const [formData, setFormData] = useState({});

  console.log(formData);
  return (
    <form className='p-5 flex flex-col gap-5 w-80 bg-white rounded  className="p-2 border border-gray-400 rounded"'>
      <input
        onChange={(e)=> setFormData(
            {...formData, productName: e.target.value}
        )
    }
        className="p-2 border border-gray-400 rounded"
        type="text"
        placeholder="Product name"
      />
      <input
        className="p-2 border border-gray-400 rounded"
        type="text"
        placeholder="Price"
      />
      <span>Select Category:</span>
      <select className="p-2 border border-gray-400 rounded">
        <option value="Men">MEN</option>
        <option value="Women">WOMEN</option>
        <option value="KIDS">KIDS</option>
      </select>
      <input
        className="p-2 border border-gray-400 rounded"
        type="url"
        placeholder="Image Url"
      />

      <button className="p-2 bg-blue-600 font-semibold text-white rounded">
        Create
      </button>
    </form>
  );
};

export default Form;
