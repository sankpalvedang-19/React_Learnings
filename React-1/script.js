import React from 'react';

let root = document.querySelector('#root')
const h1 = React.createElement('h1',{}, "Hello this is from React")
console.log(h1)
console.log(React)

ReactDOM.createRoot(root).render(h1)