import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { getProduct, getProducts } from '../../lib/products'
import ProductCard from '../../components/ProductCard'
import ShopActions from '../../components/ShopActions'
import Link from 'next/link'

export default function UrunDetay({ params }: { params: { id:string } }){
  const product = getProduct(params.id)
  const all = getProducts().filter(p => p.id !== params.id).slice(0,4)
  if(!product) return <><Header/><section className="section"><h1>Ürün bulunamadı</h1></section><Footer/></>
  const sizes = product.sizes.split(',').map(s=>s.trim())
  const colors = (product.colors || 'Standart').split(',').map(s=>s.trim())
  return (<><Header/>
    <section className="section detailGrid">
      <div className="detailImage"><img src={product.image} alt={product.name}/></div>
      <div className="detailInfo">
        <span className="badge">{product.badge}</span>
        <h1>{product.name}</h1>
        <p className="muted">{product.description}</p>
        <br/>
        <p className="price">{product.price.toLocaleString('tr-TR')} TL {product.oldPrice ? <span className="old">{product.oldPrice.toLocaleString('tr-TR')} TL</span> : null}</p>
        <br/>
        <b>Beden Seç</b><div className="choice">{sizes.map(s=><button key={s}>{s}</button>)}</div>
        <b>Renk</b><div className="choice">{colors.map(c=><button key={c}>{c}</button>)}</div>
        <p className="notice">Stok: {product.stock} adet • Güvenli ödeme ve kolay iade desteği</p>
        <ShopActions product={product}/>
        <br/>
        <a href="https://wa.me/905331671709" className="btn">WhatsApp ile Sor</a>
      </div>
    </section>
    <section className="section"><div className="sectionTitle"><h2>Benzer Ürünler</h2><Link href="/urunler">Tümünü gör →</Link></div><div className="products">{all.map(p=><ProductCard key={p.id} p={p}/>)}</div></section>
    <Footer/></>)
}
