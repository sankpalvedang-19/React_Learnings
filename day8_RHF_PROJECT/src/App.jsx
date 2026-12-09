import React, {useState} from "react";
import Navbar from "./components/Navbar";
import Usercard from "./components/Usercard";
import Form from "./components/Form";

const App = () => {
  const [toggle, setToggle] = useState(false);
    const [users, setUsers] = useState([]);
  return (
    <div className="p-3 h-screen flex flex-col gap-4">
      <Navbar setToggle={setToggle}/>

      {toggle ? (
        <div className="flex gap-4">
          {/* <Usercard /> */}
          {
            users.map((elem)=>{
              return <Usercard user = {elem} />
            })
          }
        </div>
      ) : (
        <div className="flex justify-center items-center h-[70%] ">
          <Form setUsers={setUsers} setToggle = {setToggle} />
        </div>
      )}
    </div>
  );
};

export default App;
