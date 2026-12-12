import React, {useState} from "react";
import Navbar from "./components/Navbar";
import Usercard from "./components/Usercard";
import Form from "./components/Form";

const App = () => {

  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState(JSON.parse(localStorage.getItem("users")) || []);

  const [updatedData, setUpdatedData] = useState(null)

  console.log(users)
  
  const delteUser = (id) => {
    
    let filterUser = users.filter((val)=>{
      return val.id !== id;
    })
    localStorage.setItem("users",JSON.stringify(filterUser))
    setUsers(filterUser)
  }


  return (
    <div className="p-3 h-screen flex flex-col gap-4">
      <Navbar setToggle={setToggle}/>

      {toggle ? (
        <div className="flex gap-4">
          {/* <Usercard /> */}
          {
            users.map((elem)=>{
              return <Usercard 
              setUpdatedData = {setUpdatedData}
              setToggle = {setToggle}
              key={elem.id} 
              delteUser = {delteUser} 
              user = {elem} />
            })
          }
        </div>
      ) : (
        <div className="flex justify-center items-center h-[70%] ">
          <Form 
          updatedData = {updatedData}
          users = {users} 
          setUsers={setUsers} 
          setToggle = {setToggle} />
        </div>
      )}
    </div>
  );
};

export default App;
