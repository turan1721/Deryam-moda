'use client'
import { useState } from 'react'

export default function ShopActions({ product }: { product:any }){
  const [added,setAdded] = useState(false)
  const [fav,setFav] = useState(false)

  function addToCart(){
    const cart = JSON.parse(localStorage.getItem('deryam_cart') || '[]')
    const existing = cart.find((x:any)=>String(x.id)===String(product.id))
    if(existing){
      existing.qty += 1
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: 1
      })
    }
    localStorage.setItem('deryam_cart', JSON.stringify(cart))
    setAdded(true)
    setTimeout(()=>setAdded(false), 1600)
  }

  function toggleFav(){
    const favorites = JSON.parse(localStorage.getItem('deryam_favorites') || '[]')
    const exists = favorites.find((x:any)=>String(x.id)===String(product.id))
    let next
    if(exists){
      next = favorites.filter((x:any)=>String(x.id)!==String(product.id))
      setFav(false)
    } else {
      next = [...favorites, product]
      setFav(true)
    }
    localStorage.setItem('deryam_favorites', JSON.stringify(next))
  }

  return (
    <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:10}}>
      <button className="btn btnGold" onClick={addToCart}>Sepete Ekle</button>
      <button className="btn" onClick={toggleFav}>{fav ? 'Favoride' : 'Favoriye Ekle'}</button>
      {added && <span className="notice" style={{margin:0}}>Sepete eklendi ✅</span>}
    </div>
  )
}
