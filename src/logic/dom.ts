let boxC:any=document.querySelector(".boxC")
let boxP:any=document.querySelector(".boxP")
let kardLaptop:any=document.querySelector(".kardLaptop")
let boxInfo:any=document.querySelector(".boxInfo")


interface Category{
    "id":string,
    "iconimg":string,
    "name":string,
    "about":string,
    "img":string
}

interface Product{
    "id":string,
    "iconimg":string,
    "price":string
    "name":string,
    "nameC":string,
    "about":string,
    "img":string,
    "akzia":string
}




function ShowCategory(data:Array <Category>) {
    boxC.innerHTML=""
    data.forEach( (category)=> {
        let divCategory=document.createElement("div")
        divCategory.classList.add("cotigorystyle")
        divCategory.innerHTML= `
        <img src="${category.iconimg}" alt="">
        <h2 style="margin-top:20px; margin-bottom:8px">${category.name}</h2>
        <p style=" margin-bottom:8px; color:#64748B">${category.about}</p>
        <img style="width:100%" src="${category.img}" alt="">
        `
        boxC.append(divCategory)
    });
}


function ShowProducty(data:Array <Product>) {
    boxP.innerHTML=""
    data.forEach( (product)=> {
        let divProduct=document.createElement("div")
        divProduct.classList.add("divProduct")
        divProduct.innerHTML= `
        <img style="width:100%;border-radius:10px" src="${product.img}" alt="">
        <img style="position: absolute;top: 10px;left: 250px" src="../image/Container (2).png" alt="">
        <div style="display: flex;justify-content: space-between;">
            <h3>${product.name}</h3>
            <h4 style="color: #135BEC;">${product.price}</h4>
        </div>
        <p style=" margin-bottom:10px;margin-top:10px; color:#64748B;font-size:18px">${product.about}</p>
        <button class="AddtoCart">
            <p>Add to Cart</p>
        </button>`
        boxP.append(divProduct)
    });
}

function ShowImfo(data:Array <Product>) {
    boxP.innerHTML=""
    data.forEach( (product)=> {
        let divProduct=document.createElement("div")
        divProduct.classList.add("divProduct")
        divProduct.innerHTML= `
        <img style="width:100%;border-radius:10px" src="${product.img}" alt="">
        <img style="position: absolute;top: 10px;left: 250px" src="../image/Container (2).png" alt="">
        <div style="display: flex;justify-content: space-between;">
            <h3>${product.name}</h3>
            <h4 style="color: #135BEC;">${product.price}</h4>
        </div>
        <p style=" margin-bottom:10px;margin-top:10px; color:#64748B;font-size:18px">${product.about}</p>
        <button class="AddtoCart">
            <p>Add to Cart</p>
        </button>`
        boxP.append(divProduct)
    });
}




function ShowKard(data: any) {
    let divLaptop = document.createElement("div")
    divLaptop.innerHTML = `
        <div style="display: flex;padding: 40px;justify-content: space-between;">
    <img style="width: 50%; border-radius: 20px;" src="${data.img}" alt="">
    <div style="width: 40%;">
        <span style="padding: 5px; background-color: #135BEC1A; color: #135BEC; border-radius: 20px;">Limited Edition</span>
        <h1>${data.name}</h1>
        <div style="display: flex;">
            <img src="../image/Container (3).png" alt="">
            <p>128 Reviews</p>
        </div>
        <div style="display: flex; gap:20px ;">
        <h1>${data.price}</h1>
        <h3 style="text-decoration-line: line-through; color: gray;">${data.akzia}</h3>
        <img src="../image/image.png" alt="">
        </div>
        <button style="width: 100%;padding: 20px;border: none; border-radius: 20px; display: flex;justify-content: center;grid-area: 5px;">
            <img src="../image/Container (6).png" alt="">
            <h4>Add to Cart</h4>
        </button>
        <button class="AddtoCart" >
            <h4>Buy Now</h4>
        </button>

        <hr style="margin-top: 20px;margin-bottom: 20px;">
        <div style="display: flex;justify-content: space-between;">
            <div style="display: flex;align-items: center;gap: 10px;">
                <img src="../image/Container (7).png" alt="">
                <h4>Free Express Delivery</h4>
            </div>
            <div style="display: flex;align-items: center;gap: 10px;">
                <img src="../image/Container (8).png" alt="">
                <h4>2 Year Warranty</h4>
            </div>
        </div>
    </div>
</div>`;
    kardLaptop.append(divLaptop);
}




export {ShowCategory,ShowProducty,ShowKard,ShowImfo}