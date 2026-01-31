import logo from "./logo.svg";
import "./App.css";
import { Catagery } from "./document/Catagery";
import axios from "axios";
import {  useEffect, useState } from "react";

function App() {
  let [finalcat,setFinalcat]=useState([]);
  let [finalprod,setFinalprod]=useState([]);
  let [catname,setCatname]=useState("");
  let getCategery =()=>{
    axios.get('https://dummyjson.com/products/categories')
    .then((res)=>res.data)
    .then((finalres)=>{
      console.log(finalres);
      setFinalcat(finalres)
    })
  }
  let getproducts=()=>{
    axios.get(`https://dummyjson.com/products`)
    .then((res)=>res.data)
    .then((finalres)=>{
      setFinalprod(finalres.products)
      
    })
  }
  
  useEffect(()=>{
    getCategery();
    getproducts();
  },[])
  useEffect(()=>{
    if(catname!==""){
      axios.get(`https://dummyjson.com/products/category/${catname}`)
      .then((res)=>res.data)
      .then((finalres)=>{
        setFinalprod(finalres.products)
      })
    }

  console.log(catname)
  
  },[catname])
  let productitem=finalprod.map((p,i)=>{
    return <ProdItem key={i} p={p} />
  })
  return (
    <>
      <div className="py-[40px]">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-center text-[40px] md:[30px] font-bold">
            Our products
          </h1>
          <div className="grid grid-cols-[30%_auto] gap-[20px]">
            <div>
              
              <Catagery finalcat={finalcat} setCatname={setCatname} />
            </div>
            <div>
              <div className="grid grid-cols-3 gap-5">
                {
                  finalprod.length>=1 ? productitem:"no products found"
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
function ProdItem({p}) {
  console.log(p)
  return (
    <div className="shadow-lg text-center pb-[16px]">
      <img className="w-[100%] h-[220px"
        src={p.thumbnail}
        alt="product"
      />
      <h4>{p.title}</h4>
      <p>Rs. {p.price}</p>
    </div>
  );
}
