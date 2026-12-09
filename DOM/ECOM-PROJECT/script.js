const createbtn = document.querySelector("#create");
const formDiv = document.querySelector(".form");
const closeBtn = document.querySelector("#close");
const form = document.querySelector("form");
const productsDiv = document.querySelector('.products')

let updateIndex = null;

createbtn.addEventListener("click", () => {
    formDiv.style.display = "flex";
    form[0].value = ""
    form[1].value = ""
    form[2].value = ""
    form[3].value = ""
});

closeBtn.addEventListener("click", () => {
    formDiv.style.display = "none";
});

const productArr = JSON.parse(localStorage.getItem('products')) || [];


let ui = ()=>{
    productsDiv.innerHTML='';
    productArr.forEach((elem, index)=>{
    productsDiv.innerHTML += `<div class="product-card">
                <div class="img">
                    <img src="${elem.image}" alt="">
                </div>
                <div class="text">
                    <h3>${elem.productName}</h3>
                    <p>${elem.description}</p>
                    <p>${elem.price}</p>
                </div>
                <div class="btn">
                    <button id="update" onclick = "updateProduct('${elem.productName}')">Update</button>
                    <button onclick = "deleteProduct('${index}')" id="del">Delete</button>
                </div>
            </div>`
    })
}

ui();


form.addEventListener("submit", (event) => {
    event.preventDefault();
    
    let productName = event.target[0].value;
    let description = event.target[1].value;
    let price = event.target[2].value;
    let image = event.target[3].value;
    
    if (
        productName.trim() === "" ||
        description.trim() === "" ||
        price.trim() === "" || 
        image.trim() === ""
    ) {
        alert("Please fill-out all the required fields");
        return;
    }
    
    let obj = {
        productName,
        description,
        price,
        image,
    };
    
    if(updateIndex !== null){
        productArr[updateIndex] = obj
        updateIndex = null;
        localStorage.setItem('products',JSON.stringify(productArr))
    }else{
        productArr.push(obj);
        localStorage.setItem('products',JSON.stringify(productArr))
    }
    
    ui();
    
    form.reset();
    formDiv.style.display = "none";
});

const updateProduct=(name)=>{
    formDiv.style.display = "flex";
    
    let product = productArr.find((elem)=>elem.productName === name  
    )
    
    updateIndex = productArr.findIndex((elem) => elem.productName === name);

    form[0].value = product.productName
    form[1].value = product.description
    form[2].value = product.price
    form[3].value = product.image

}

const deleteProduct = (index) => {
    productArr.splice(index,1);
    localStorage.setItem('products',JSON.stringify(productArr))
    ui()
}