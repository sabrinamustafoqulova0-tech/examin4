import { category,product } from "./main.js";
import axios from "axios"
import { ShowCategory,ShowProducty,ShowKard,} from "./dom.js";
import { ShowLaptop } from "./laptop.js";

async function getcategory() {
    try {
        let {data}=await axios.get(category)
        ShowCategory(data)
    } catch (error) {
        
    }
}

async function getproduct() {
    try {
        let {data}=await axios.get(product)
        ShowProducty(data)
    } catch (error) {
        
    }
}

async function getinfo() {
    try {
        let {data}=await axios.get(product)
        ShowKard(data)
    } catch (error) {
        
    }
}
async function getlaptop() {
    try {
        let {data}=await axios.get(product)
        ShowLaptop(data)
    } catch (error) {
        
    }
}

async function getKard() {
 try {
    let id:any= localStorage.getItem("id")
    let {data}=await axios.get(`${product}/${id}`)
    ShowKard(data)
 } catch (error) {
    console.error(error);
 }   
}

async function Selectname(text:any) {
    try {
        if(text==""){
            getlaptop()
        }
        else{
            
        let res=await axios.get(`${product}?nameC=${text}`)
        ShowLaptop(res.data)
        }
    } catch (error) {
        console.error(error);
    }
}




export {getcategory,getproduct,getlaptop,getKard,Selectname}