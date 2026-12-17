import React, {useState} from "react";
import Navbar from "./components/Navbar";
import Usercard from "./components/Usercard";
import Form from "./components/Form";

const App = () => {

  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);
  console.log(users)

  const deleteUser = (id)=>{
    console.log(id)
  }


  return (
    <div className="p-3 h-screen flex flex-col gap-4">
      <Navbar setToggle={setToggle}/>

      {toggle ? (
        <div className="flex flex-wrap gap-4">
          {/* <Usercard /> */}
          {
            users.map((elem)=>{
              return <Usercard user = {elem}
              deleteUser = {deleteUser}
              />
            })
          }
        </div>
      ) : (
        <div className="flex justify-center items-center h-[70%] ">
          <Form users = {users} setUsers={setUsers} setToggle = {setToggle} />
        </div>
      )}
    </div>
  );
};

export default App;