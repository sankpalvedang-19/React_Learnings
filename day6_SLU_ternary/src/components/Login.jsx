import React from "react";

const Login = ({setToggle}) => {
  return (
    <div className="bg-white w-100 p-10 rounded flex flex-col gap-3">
      <h1>Login here </h1>
      <form className="flex flex-col gap-3" action="">
        <input
          className="p-2 border border-gray-500 rounded"
          type="text"
          name="email"
          placeholder="Email"
        />
        <input
          className="p-2 border border-gray-500 rounded"
          type="text"
          name="pass"
          placeholder="Password"
        />
        <button className="p-2 bg-blue-500 text-white rounded">Login</button>
      </form>
      <p>
        {" "}
        Didn't have account?{" "}
        <span onClick={()=> setToggle((prev)=> !prev)} className="text-blue-700 font-semibold cursor-pointer">
          Register here
        </span>
      </p>
    </div>
  );
};

export default Login;
