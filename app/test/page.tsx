"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { pb } from "@/lib/pocketBase";
import React, { useState, useEffect } from "react";
type Product = {
  id: string;
  title: string;
  price: number;
  active: boolean;
};
const TestPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [newTitle,setNewTitle]=useState("");
  const fetchProduct = async () => {
    try {
      const records = await pb.collection<Product>("product").getFullList({
        sort: "-price",
      });
      setProducts(records)
    } catch (error) {
        console.error(error);
    }
  };

  useEffect(()=>{
    fetchProduct()
  }, [])

  const deleteProduct=async(id:string)=>{
    try {
        await pb.collection('product').delete(id);
        setProducts(products.filter(product=>product.id !== id))
    } catch (error) {
        
    }
  }
  const updateProduct=async(id:string)=>{
    try {
        const record = await pb.collection('product').update(id, {title:newTitle});
        setProducts(products.map(product=>
            product.id === id ? {...product,title:newTitle}: product
        ))
        setNewTitle("");
    } catch (error) {
        
    }
  }
  return <div>
    {products.map((product)=>(
        <div key={product.id}>
           <div>{product.title}</div>
           <Input
           type="text"
           value={newTitle}
           onChange={(e)=>setNewTitle(e.target.value)}/>
           <Button variant={"default"} onClick={()=>updateProduct(product.id)}>Update</Button>
           <Button variant={"destructive"} onClick={()=>deleteProduct(product.id)}>Delete</Button>
        </div>
    ))}
  </div>;
};

export default TestPage;
