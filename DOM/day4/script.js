const form = document.querySelector('form')
const inp1 = document.querySelector('#name')
const inp2 = document.querySelector('#email')
const users = document.querySelector('.users')


let userData = [

  {
    "id": 1,
    "name": "Aarav Sharma",
    "email": "aarav.sharma@example.com",
    "image": "https://i.pravatar.cc/150?img=1",
    "dob": "1999-04-15"
  },
  {
    "id": 2,
    "name": "Priya Patel",
    "email": "priya.patel@example.com",
    "image": "https://i.pravatar.cc/150?img=2",
    "dob": "2001-08-23"
  },
  {
    "id": 3,
    "name": "Rohan Mehta",
    "email": "rohan.mehta@example.com",
    "image": "https://i.pravatar.cc/150?img=3",
    "dob": "1998-12-07"
  },
  {
    "id": 4,
    "name": "Ananya Desai",
    "email": "ananya.desai@example.com",
    "image": "https://i.pravatar.cc/150?img=4",
    "dob": "2002-02-19"
  },
  {
    "id": 5,
    "name": "Vikram Joshi",
    "email": "vikram.joshi@example.com",
    "image": "https://i.pravatar.cc/150?img=5",
    "dob": "1997-06-30"
  },
  {
    "id": 6,
    "name": "Sneha Kulkarni",
    "email": "sneha.kulkarni@example.com",
    "image": "https://i.pravatar.cc/150?img=6",
    "dob": "2000-11-12"
  },
  {
    "id": 7,
    "name": "Aditya Nair",
    "email": "aditya.nair@example.com",
    "image": "https://i.pravatar.cc/150?img=7",
    "dob": "1999-09-05"
  },
  {
    "id": 8,
    "name": "Isha Verma",
    "email": "isha.verma@example.com",
    "image": "https://i.pravatar.cc/150?img=8",
    "dob": "2003-01-27"
  },
  {
    "id": 9,
    "name": "Karan Singh",
    "email": "karan.singh@example.com",
    "image": "https://i.pravatar.cc/150?img=9",
    "dob": "1996-03-18"
  },
  {
    "id": 10,
    "name": "Neha Shah",
    "email": "neha.shah@example.com",
    "image": "https://i.pravatar.cc/150?img=10",
    "dob": "2001-07-21"
  }
]



const ui = ()=>{
  users.innerHTML = ""
  userData.forEach((elem, index)=>{
    users.innerHTML += `<div class="user_card">
    <div class="img_box">
    <img src="${elem.image}" alt="Beautiful City">
    </div>
    <div class="text">
    <h3>${elem.name}</h3>
    <p>${elem.email}</p>
    </div>
    <div class="actions">
    <button id ='edit'>Edit</button>
    <button onclick = "deleteCard(${index})" id = 'del'>Delete</button>
    </div>
    </div>`
  })
}

ui();

form.addEventListener('submit',(events)=>{
  events.preventDefault();
  let name = inp1.value;
  let email = inp2.value;
  let image = iurl.value;
  if(name.trim() === "" && email.trim() ==="") return
  
  userData.push({
    name,
    email,
    image
  })
  
  ui();
  
    form.reset();
  })
  
  let deleteCard = (index)=>{
    userData.splice(index,1)
    ui();
  };