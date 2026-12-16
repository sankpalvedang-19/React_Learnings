import React from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import { useState } from "react";
import Usercard from "./components/Usercard";

const App = () => {
  // const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);

  return (
    <div className="h-screen bg-gray-300">

      <Register users={users} setUsers={setUsers} />
      <div className="flex gap-4">
      {
        users.map((elem) => <Usercard user={elem} />)
      }
      </div>

      {/* {toggle ? (
        users.map((elem) => <Usercard user={elem} />)
      ) : (
        <Register users={users} setUsers={setUsers} setToggle={setToggle} />
      )} */}

    </div>
  );
};

export default App;
