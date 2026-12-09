// // attributtes and properties
// //  -setAttribute, getAttribute, removeAttribute, hasAttribute

// // creating inserting and removing elements from DOM 

// // Attribute - predefined keywords in HTML, like id src alt type placeholder class, they are static and cannot be changed

// // ex attribute -> id = 'box' <- property


// // Properties - like value of the attribute

// const h3 = document.querySelector('#id1')

// // let res = h3.getAttribute('id')
// // console.log(res)

// //

// h3.setAttribute('width','200px')

// console.log(h3.getAttribute('width'));

// h3.removeAttribute('class')
// console.log(h3.getAttribute('class'));

// console.log(h3.hasAttribute('width'));


const inp = document.querySelector('input')
const btn = document.querySelector('button')

btn.addEventListener('click',()=>{
    console.log(inp.value)

    // using inp.value we get always the live updated value
    // using the getattribute('value') method as it is static it will return the default value
})

// CRUD in DOM
// 1. createElement
let footer = document.createElement('footer')
  
// document.body.appendChild(footer)

const main = document.querySelector('main')

main.appendChild(footer)

// for insertion ----
// appendChild - to append single element
// append - to append multiple child
// always add  all elements at the last of the targeted location

// to remove the element
main.removeChild(footer)

// 