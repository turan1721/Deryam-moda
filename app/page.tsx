import Link from 'next/link'
import Header from './components/Header'
import Footer from './components/Footer'
import ProductCard from './components/ProductCard'
import { getProducts } from './lib/products'

export default function Home(){
  const products = getProducts()
  return (<><Header/><main>
    <section className="hero">
      <div className="heroText"><p className="eyebrow">YENİ SEZON / YAZ KOLEKSİYONU</p><h1>Kendi stilini<br/><em>yarat!</em></h1><p>DERYAM MODA’da zarif elbiseler, modern etekler ve güven veren premium alışveriş deneyimi.</p><Link href="/urunler" className="btn btnGold">Koleksiyonu Keşfet →</Link></div>
      <div className="heroVisual"><div className="floatCard season">YENİ SEZON<br/><b>2026</b></div><div className="sign">DERYAM<br/><span>MODA</span></div><div className="floatCard whats">💬 WhatsApp Destek<br/><b>Hemen Yazın!</b></div><div className="floatCard rating">⭐️⭐️⭐️⭐️⭐️ <b>4.9/5</b><br/>Müşteri memnuniyeti</div></div>
    </section>

    <section className="features"><div><b>🚚 Ücretsiz Kargo</b><span>1500 TL ve üzeri</span></div><div><b>🛡️ Güvenli Ödeme</b><span>SSL ve 3D Secure</span></div><div><b>📦 Kolay İade</b><span>14 gün iade desteği</span></div><div><b>💬 Canlı Destek</b><span>WhatsApp ile iletişim</span></div></section>

    <section className="section"><div className="sectionTitle"><h2>Koleksiyonlar</h2><span>Stilini tamamlayan parçalar</span></div><div className="categories">{['Elbise','Etek','Büyük Beden','Yeni Sezon'].map(c=><Link className="cat" href="/urunler" key={c}><h3>{c}</h3><span>Keşfet →</span></Link>)}</div></section>

    <section className="section"><div className="sectionTitle"><h2>Yeni Sezon Ürünleri</h2><Link href="/urunler">Tümünü gör →</Link></div><div className="products">{products.map(p=><ProductCard key={p.id} p={p}/>)}</div></section>

    <section className="section editorial"><div className="sectionTitle"><h2>DERYAM MODA Stili</h2><span>Gerçek ürünlerle premium vitrin</span></div><div className="editorialGrid"><div className="editorialCard"><h3>Yazın en zarif parçaları</h3><p>Çiçek desenli elbiselerle enerjik, şık ve özgün bir görünüm.</p><Link href="/urunler" className="btn btnGold">Alışverişe Başla</Link></div><div className="editorialCard light"><h3>Canlı Desenli Etekler</h3><p>Günlük kombinlere hareket katan rahat kesimler.</p><Link href="/urunler" className="btn btnLight">İncele</Link></div></div></section>

    <section className="section reviews"><div className="review"><div className="stars">★★★★★</div><p>Site güven veriyor, ürün detayları anlaşılır.</p><b>Aylin K.</b></div><div className="review"><div className="stars">★★★★★</div><p>Ürün fotoğrafları ve beden seçenekleri çok kullanışlı.</p><b>Merve T.</b></div><div className="review"><div className="stars">★★★★★</div><p>Şık ve profesyonel bir moda sitesi.</p><b>Seda Y.</b></div></section>

    <section className="section"><div className="sectionTitle"><h2>Instagram Stil Galerisi</h2><span>@deryammoda</span></div><div className="instaGrid">{products.map(p=><div className="insta" key={p.id}><img src={p.image} alt={p.name}/></div>)}</div></section>
  </main><a className="fixedWa" href="https://wa.me/905331671709">💬 WhatsApp Destek</a><Footer/></>)
}
