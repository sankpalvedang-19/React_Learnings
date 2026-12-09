// console.log(window.document);

// Selection of an element 
// const h1 = document.querySelector('h1') | only selects first tag

// for selecting all tags
// const h1 = document.querySelectorAll('h1')


// h1.textContent = "hey"

// It works live (HTML Collection)
// const h1 = document.getElementsByTagName('h1')

// getting elements by id
// const h1= document.getElementById('#head')

// for multiple elements getting by id: 
// const h1 = document.getElementsByClassName('heading')


// UNIVERSAL SELECTOR || most used and useful 
// const h1 = document.querySelector()

// console.dir(h1)



//changing HTML
// h1.textContent = 'polo'
// h1.innerHTML = 'Polo'
// h1.innerText = 'same text'

// innerHTML will change the entire html of that selected tag, meaning if it has child tags like multiple p and span  it will delete everything and will write the given text, that too only one, not the amount of tags present || Pura structure ud jayega

// also used when we want to use html tags in our new content



// const body = document.body

// console.log(body.innerText);


// change CSS - 
// const body = document.body
// body.style.backgroundColor='red'
// const h1 = document.querySelector('h1')
// h1.style.color = 'red'
// h1.style.fontSize = '80px'
// h1.style.fontStyle='italic'


// selecting by class or either id

// how to get any tag it's class
// const h1 = document.querySelector('.heading')
// h1.textContent = 'hey I am changed///'
//1. classlist.add("box") | add class to element
//2. classlist.remove("heading") | delete 
// 3.classlist.contain("heading") | is listed or not returns boolean
// 4.classlist.toggle("head") | if exist then remove, or if not then it will add the class we provide, if already exists remove the class, toggle like a button 
// 5.classlist.replace(class, newclass) || purani class ko new class se replace kar dega 


// making a bulb and button with eventlistener 
const bulb = document.querySelector('.bulb')
const btn = document.querySelector('button')

// let flag = true

// btn.addEventListener("click",()=>{
//     if(flag){
//         bulb.style.backgroundColor = 'yellow';
//         btn.textContent = 'OFF'
//         flag = false;
//     }else{
//         bulb.style.backgroundColor = 'transparent';
//         btn.textContent = 'ON'
//         flag = true
//     }
// })

btn.addEventListener("click",()=>{
    let val = bulb.classList.toggle('lightup');

    if(val){
        btn.textContent = 'OFF';
    }else{
        btn.textContent = 'ON';
    }

})