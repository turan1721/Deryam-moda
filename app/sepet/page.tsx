'use client'
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'

export default function Sepet(){
  const [cart,setCart] = useState<any[]>([])
  const [coupon,setCoupon] = useState('')
  const [discount,setDiscount] = useState(0)
  const [message,setMessage] = useState('')

  useEffect(()=>{ setCart(JSON.parse(localStorage.getItem('deryam_cart') || '[]')) },[])

  function save(next:any[]){ setCart(next); localStorage.setItem('deryam_cart', JSON.stringify(next)) }
  function inc(id:any){ save(cart.map(x=>String(x.id)===String(id) ? {...x, qty:x.qty+1} : x)) }
  function dec(id:any){ save(cart.map(x=>String(x.id)===String(id) ? {...x, qty:Math.max(1,x.qty-1)} : x)) }
  function remove(id:any){ save(cart.filter(x=>String(x.id)!==String(id))) }

  async function applyCoupon(){
    const res = await fetch('/api/coupons')
    const coupons = await res.json()
    const c = coupons.find((x:any)=>x.code.toUpperCase() === coupon.toUpperCase() && x.active)
    if(!c){ setMessage('Kupon bulunamadı veya pasif.'); setDiscount(0); return }
    if(c.type === 'percent') setDiscount(total * (Number(c.value)/100))
    if(c.type === 'amount') setDiscount(Number(c.value))
    if(c.type === 'shipping') setMessage('Kargo kampanyası uygulandı.')
    else setMessage(c.code + ' kuponu uygulandı.')
  }

  const total = cart.reduce((a,x)=>a + (Number(x.price) * Number(x.qty)), 0)
  const shipping = total >= 1500 ? 0 : 99.90
  const grand = Math.max(0, total + shipping - discount)

  return (<><Header/><section className="section">
    <div className="sectionTitle"><h2>Sepetim</h2><span>Kupon destekli sepet</span></div>
    {cart.length === 0 ? <div className="accountCard"><h3>Sepetin boş</h3><br/><Link className="btn btnGold" href="/urunler">Alışverişe Başla</Link></div> :
    <div className="cartGrid">
      <div className="cartBox">
        {cart.map(item=><div key={item.id} className="cartItem">
          {item.image?.startsWith('/uploads/') ? <img src={item.image} alt={item.name}/> : <div>{item.image}</div>}
          <div><h3>{item.name}</h3><p>{Number(item.price).toLocaleString('tr-TR')} TL</p><div className="qty"><button onClick={()=>dec(item.id)}>-</button><b>{item.qty}</b><button onClick={()=>inc(item.id)}>+</button><button onClick={()=>remove(item.id)}>Sil</button></div></div>
        </div>)}
      </div>
      <div className="cartBox">
        <h3>Sipariş Özeti</h3>
        <div className="couponBox"><input placeholder="Kupon kodu" value={coupon} onChange={e=>setCoupon(e.target.value)}/><button className="btn" onClick={applyCoupon}>Uygula</button></div>
        {message && <div className="notice">{message}</div>}
        <p>Ürün toplamı: {total.toLocaleString('tr-TR')} TL</p>
        <p>Kargo: {shipping === 0 ? 'Ücretsiz' : shipping.toLocaleString('tr-TR') + ' TL'}</p>
        <p>İndirim: {discount.toLocaleString('tr-TR')} TL</p><br/>
        <b>Toplam: {grand.toLocaleString('tr-TR')} TL</b><br/><br/>
        <Link className="btn btnGold" href="/checkout">Güvenli Ödemeye Geç</Link>
      </div>
    </div>}
  </section><Footer/></>)
}
