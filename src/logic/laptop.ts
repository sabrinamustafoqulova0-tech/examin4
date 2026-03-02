let boxL:any=document.querySelector(".boxL")
let Select:any=document.querySelector(".Select")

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

import { Selectname } from "./api.js"

Select.onchange=()=>{
    Selectname(Select.value)
}
function ShowLaptop(data:Array <Product>) {
    boxL.innerHTML=""
    data.forEach( (laptop)=> {
        let aLaptop=document.createElement("a")
        aLaptop.classList.add("aLaptop")
        aLaptop.innerHTML=   `
            <div style="width: 350px;margin-top:50px ">
                <div style="border-top-left-radius: 20px; border-top-right-radius: 20px; padding: 30px;background-color: #F8FAFC;height:200px">
                    <img style="width: 250px;margin-left: 25px;margin-top:25px" src="${laptop.img}" alt="">
                </div>
                <div style="border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; padding: 20px;background-color:#fff;">
                <h2>${laptop.name}</h2>
                <h4>${laptop.nameC}</h4>
                <p style="color: gray;margin-top:10px;margin-bottom:10px">${laptop.about}</p>
                <h2>${laptop.price}</h2>
                </div>
            </div>`
            
    aLaptop.onclick =()=>{
    localStorage.setItem("id",laptop.id)
    aLaptop.href="../page/info.html"
}
            boxL.append(aLaptop)
    });
}
export{ShowLaptop}