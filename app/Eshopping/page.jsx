'use client';
import { useState } from 'react'

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Гар утас', price: 1200000, quantity: 5 },
  { id: 2, name: 'Чихэвч', price: 85000, quantity: 12 },
  { id: 3, name: 'Гар цүнх', price: 45000, quantity: 3 },
  { id: 4, name: 'Ном', price: 25000, quantity: 20 },
  { id: 5, name: 'Кофе', price: 8000, quantity: 0 },
];

console.log(INITIAL_PRODUCTS)

export default function Page() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS)
  const [cart, setCart] = useState([])

  const addTocard = (product) => {
    const found = cart.find((cartItem) => {
      return cartItem.id === product.id;
    })

    if (found) {
      const newCartItem = cart.map((cartItem) => {
        if (cartItem.id === product.id) {
          return { ...cartItem, quantity: cartItem.quantity + 1 }
        } else {
          return cartItem;
        }
        
      })
      setCart(newCartItem)
    } else {
      const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      }
      setCart([...cart, cartItem])
    }
      const oProducts = products.map(gaa => { 
    if (gaa.id === product.id) {
      return ({...gaa, quantity: gaa.quantity - 1})
    } else { 
      return gaa;
    }

  })
  setProducts(oProducts)
  }
const delToProducts = (productantsar) => { 
  const oProducts = products.map(gaa => { 
    if (gaa.id === productantsar.id) {
      return ({...gaa, quantity: gaa.quantity + 1})
    } else { 
      return gaa;
    }

  })
  setProducts(oProducts)
        const newCartItem = cart.map((cartItem) => {
        if (cartItem.id === productantsar.id) {
          return { ...cartItem, quantity: cartItem.quantity - 1 }
        } else {
          return cartItem;
        }
        
      })
      setCart(newCartItem)
      
}
  const addTocardpro = (product) => {
    const found = cart.find((cartItem) => {
      return cartItem.id === product.id;
    })

    if (found) {
      const newCartItem = cart.map((cartItem) => {
        if (cartItem.id === product.id) {
          return { ...cartItem, quantity: cartItem.quantity + 1 }
        } else {
          return cartItem;
        }
        
      })
      setCart(newCartItem)
    } else {
      const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      }
      setCart([...cart, cartItem])
    }
      const oProducts = products.map(gaa => { 
    if (gaa.id === product.id) {
      return ({...gaa, quantity: gaa.quantity - 1})
    } else { 
      return gaa;
    }

  })
  setProducts(oProducts)
  }
const delAllProducts = (productall) => { 
        const oaProduct = INITIAL_PRODUCTS.filter((p) => {
            return p.id === productall.id
        })
        const uProducts = products.map(gaal => {
            if (gaal.id === productall.id) {
                return { ...gaal, quantity: oaProduct ? oaProduct.quantity : gaal.quantity }
            } else {
                return gaal
            }
        })
        setProducts(uProducts)
        const uuCart = cart.filter(cartItem => cartItem.id !== productall.id)
        setCart(uuCart)
}

  return (
    <div >
      <h1>Jagsaalt</h1>
      {products.map((product) => {
        return (
          <div key={product.id} className='flex gap-5'>
            <div>{product.id}</div>
            <div>{product.name}</div>
            <div>{product.price}</div>
            <div>{product.quantity}</div>
            <button onClick={() => addTocard(product)}>Nemeecee</button>
          </div>
        )
      })}

      {cart.map((cartItem) => {
        return (
          <div key={cartItem.id} className='flex gap-5'>
            <div>{cartItem.name} x {cartItem.quantity} x {cartItem.price}</div>
            <button onClick={() => delToProducts(cartItem)}>-</button>
            <button onClick={() => addTocardpro(cartItem)}>+</button>
            <button onClick={() => delAllProducts(cartItem)}>Delete all</button>
          </div>
        )
      })}
    </div>
  )
}
