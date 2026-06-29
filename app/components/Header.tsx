import Link from 'next/link'
export default function Header(){
  return (<>
    <div className="topbar"><span>🚚 1500 TL üzeri ücretsiz kargo</span><span>🔒 Güvenli ödeme</span><span>↩️ Kolay iade</span><span>💬 WhatsApp: 0533 167 1709</span></div>
    <header className="header"><div className="search">Ürün veya kategori ara...</div><Link href="/" className="logo">DERYAM <span>MODA</span><small>Kendi stilini yarat</small></Link><div className="actions"><Link href="/giris">Giriş</Link><Link href="/hesabim">Hesabım</Link><Link href="/favoriler">Favoriler</Link><Link href="/admin">Panel</Link><Link href="/sepet">🛒 Sepet</Link></div></header>
    <nav className="nav"><Link href="/">Ana Sayfa</Link><Link href="/urunler">Elbise</Link><Link href="/urunler">Etek</Link><Link href="/urunler">Büyük Beden</Link><Link href="/siparis-takip">Sipariş Takip</Link><Link href="/admin">Yönetim Paneli</Link></nav>
  </>)
}
