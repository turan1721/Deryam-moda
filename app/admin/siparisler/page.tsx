import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { getOrders } from '../../lib/orders'

export default function AdminSiparisler(){
  const orders = getOrders()
  return <><Header/><section className="section">
    <div className="sectionTitle"><h2>Sipariş Yönetimi</h2><span>Durum ve kargo takip hazırlığı</span></div>
    <div className="panel">
      <table className="table">
        <thead><tr><th>Sipariş No</th><th>Müşteri</th><th>Telefon</th><th>Tutar</th><th>Durum</th><th>Kargo</th><th>Tip</th></tr></thead>
        <tbody>{orders.map(o=><tr key={o.id}><td>{o.id}</td><td>{o.customer}</td><td>{o.phone}</td><td>{o.total.toLocaleString('tr-TR')} TL</td><td><span className="orderStatus">{o.status}</span></td><td>{o.cargo}</td><td>{o.isGuest ? 'Kayıtsız' : 'Üye'}</td></tr>)}</tbody>
      </table>
      <div className="notice">V10’da buradan sipariş durumu ve kargo takip numarası düzenlenecek.</div>
    </div>
  </section><Footer/></>
}
