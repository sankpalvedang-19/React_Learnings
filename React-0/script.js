// console.log(window)
// CDN fullform  -  Content Delivery Network || Copy karo koi bhi chiz nearest server se || links provide karta hai kisi bhi library ya framework ki

// console.log(React)

let h1 = document.createElement("h1");
h1.textContent = "hello";
document.body.append(h1);

let rh1 = React.createElement("h1", { class: "Box" }, React.createElement('span',null,"I am span created inside H1 Using REACT!"));

let rootDomElem = document.querySelector('#root')

let rootofReact = ReactDOM.createRoot(rootDomElem)

rootofReact.render(rh1)



console.log("real dom", h1);
console.log("react virtual dom", rh1);
