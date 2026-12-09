// console.log('hello')
// //

// const main = document.querySelector('main')

// main.addEventListener('click',(e)=>{
//     console.log(e.target)
// })


// let random = Math.random() * 10
// let r = Math.floor(random)
// console.log(r);


const main= document.querySelector('main')


const btn = document.querySelector('button')

const timer = document.querySelector('.timer')

// const box = document.querySelector('.box')
const box = document.createElement('div')

const overlay = document.querySelector('#overlay')

const scoree = document.querySelector('.score')


box.classList.add('box')

let time = 0;
let interval;
let score = 0;

const randomBox = ()=>{
        box.style.backgroundColor = randomColor()

        let mainH = main.clientHeight - box.offsetHeight;
        let mainW = main.clientWidth - box.offsetWidth;
        const ry = Math.random() * mainH;
        const rx =Math.random() * mainW;
        box.style.top = `${ry}px`
        box.style.left = `${rx}px`
        time += 1
        timer.textContent = time;
}

const randomColor = ()=>{
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)

    return `rgb(${r},${g},${b})`;
}

btn.addEventListener('click',()=>{
    main.append(box)
    clearInterval(interval)

    interval = setInterval(()=>{
        randomBox()
    },1000)

    setTimeout(()=>{
        clearInterval(interval)
        overlay.style.display = "flex";
    },10000)
})

box.addEventListener('click',()=>{
    score +=1; 
    scoree.textContent = score;
})