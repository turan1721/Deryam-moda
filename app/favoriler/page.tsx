'use client'
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import Link from 'next/link'

export default function Favoriler(){
  const [items,setItems]=useState<any[]>([])
  useEffect(()=>{ setItems(JSON.parse(localStorage.getItem('deryam_favorites') || '[]')) },[])
  return <><Header/><section className="section"><div className="sectionTitle"><h2>Favorilerim</h2><span>Beğendiğin ürünler</span></div>{items.length===0 ? <div className="accountCard"><h3>Henüz favori ürün yok</h3><br/><Link className="btn btnGold" href="/urunler">Ürünleri İncele</Link></div> : <div className="products">{items.map(p=><ProductCard key={p.id} p={p}/>)}</div>}</section><Footer/></>
}
