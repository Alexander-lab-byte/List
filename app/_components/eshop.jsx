"use client";
import { useState } from "react";

const INITIAL_PRODUCTS = [
  { id: 1, name: "Гар утас", price: 1200000, quantity: 5 },
  { id: 2, name: "Чихэвч", price: 85000, quantity: 12 },
  { id: 3, name: "Гар цүнх", price: 45000, quantity: 3 },
  { id: 4, name: "Ном", price: 25000, quantity: 20 },
  { id: 5, name: "Кофе", price: 8000, quantity: 0 },
];
console.log(INITIAL_PRODUCTS)
export default function Page() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
 
  const adder = (pro) => {
    if(pro.quantity <= 0 )
        return setProducts (products.map((p, index) => {
            if(p.id ===product.id) 
                return {...p, quantity: p.quantity -1}
        }))
  }
}
return(
    <div>
        <h1>
            Jagsaalt
        </h1>
        <div>
            {INITIAL_PRODUCTS}
        </div>
    </div>
)