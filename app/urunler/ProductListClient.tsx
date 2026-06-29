'use client'
import { useState } from 'react'
import ProductCard from '../components/ProductCard'

export default function ProductListClient({ products }: { products:any[] }){
  const [category,setCategory] = useState('Tümü')
  const [maxPrice,setMaxPrice] = useState('')
  const [search,setSearch] = useState('')

  const filtered = products.filter(p => {
    const catOk = category === 'Tümü' || p.category === category
    const priceOk = !maxPrice || Number(p.price) <= Number(maxPrice)
    const searchOk = !search || p.name.toLowerCase().includes(search.toLowerCase())
    return catOk && priceOk && searchOk
  })

  return (
    <>
      <div className="filterBar">
        <input placeholder="Ürün ara..." value={search} onChange={e=>setSearch(e.target.value)}/>
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          <option>Tümü</option>
          <option>Elbise</option>
          <option>Etek</option>
          <option>Büyük Beden</option>
        </select>
        <input placeholder="Maksimum fiyat" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}/>
      </div>
      <div className="notice">{filtered.length} ürün listeleniyor.</div>
      <div className="products">{filtered.map(p=><ProductCard key={p.id} p={p}/>)}</div>
    </>
  )
}
