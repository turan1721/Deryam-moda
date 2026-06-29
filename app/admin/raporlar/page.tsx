import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { getOrders } from '../../lib/orders'
import { getProducts } from '../../lib/products'

export default function Raporlar(){
  const orders = getOrders()
  const products = getProducts()
  const revenue = orders.reduce((a,o)=>a+o.total,0)
  const stock = products.reduce((a,p)=>a+p.stock,0)
  const lowStock = products.filter(p=>p.stock <= 10)

  return <><Header/><section className="section">
    <div className="sectionTitle"><h2>Satış Raporları</h2><span>DERYAM MODA yönetim özeti</span></div>
    <div className="dashboardGrid">
      <div className="dashCard"><b>{orders.length}</b><span>Toplam Sipariş</span></div>
      <div className="dashCard"><b>{revenue.toLocaleString('tr-TR')} TL</b><span>Toplam Ciro</span></div>
      <div className="dashCard"><b>{products.length}</b><span>Toplam Ürün</span></div>
      <div className="dashCard"><b>{stock}</b><span>Toplam Stok</span></div>
    </div>
    <br/>
    <div className="accountGrid">
      <div className="accountCard">
        <h3>Satış Grafiği</h3>
        <p>Bu hafta</p><div className="chartBar"><span style={{width:'65%'}}></span></div>
        <p>Bu ay</p><div className="chartBar"><span style={{width:'82%'}}></span></div>
        <p>Kampanya satışları</p><div className="chartBar"><span style={{width:'48%'}}></span></div>
      </div>
      <div className="accountCard">
        <h3>Düşük Stok Uyarısı</h3><br/>
        {lowStock.length === 0 ? <p>Düşük stoklu ürün yok.</p> : lowStock.map(p=><p key={p.id}>⚠️ {p.name} - {p.stock} adet</p>)}
      </div>
    </div>
  </section><Footer/></>
}
