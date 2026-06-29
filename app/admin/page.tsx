'use client'
import { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useRouter } from 'next/navigation'

type Product = {
  id:string
  name:string
  category:string
  price:number
  oldPrice?:number
  stock:number
  sizes:string
  colors?:string
  badge:string
  image:string
  description:string
}

function Thumb({ image }: { image:string }) {
  if (image?.startsWith('/uploads/')) return <img className="thumb" src={image} alt="" />
  return <div className="thumb">{image}</div>
}

const emptyForm = {
  id:'',
  name:'',
  category:'Elbise',
  price:'',
  oldPrice:'',
  stock:'',
  sizes:'S, M, L',
  colors:'',
  badge:'Yeni',
  image:'👗',
  description:''
}

export default function Admin(){
  const router = useRouter()
  const [ready,setReady]=useState(false)
  const [products,setProducts]=useState<Product[]>([])
  const [uploading,setUploading]=useState(false)
  const [editing,setEditing]=useState(false)
  const [form,setForm]=useState<any>(emptyForm)

  useEffect(()=>{
    if(localStorage.getItem('deryam_admin')!=='ok') router.push('/admin/login')
    else { setReady(true); load() }
  },[])

  async function load(){
    const res = await fetch('/api/products')
    setProducts(await res.json())
  }

  async function upload(file: File){
    setUploading(true)
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch('/api/upload', { method:'POST', body:fd })
    const data = await res.json()
    setForm({...form, image:data.url})
    setUploading(false)
  }

  async function saveProduct(e:any){
    e.preventDefault()
    await fetch('/api/products', {
      method: editing ? 'PUT' : 'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(form)
    })
    setForm(emptyForm)
    setEditing(false)
    load()
  }

  function startEdit(p:Product){
    setEditing(true)
    setForm({
      id:p.id,
      name:p.name,
      category:p.category,
      price:String(p.price),
      oldPrice:p.oldPrice ? String(p.oldPrice) : '',
      stock:String(p.stock),
      sizes:p.sizes,
      colors:p.colors || '',
      badge:p.badge,
      image:p.image,
      description:p.description
    })
    window.scrollTo({top:0,behavior:'smooth'})
  }

  async function remove(id:string){
    if(!confirm('Bu ürünü silmek istiyor musun?')) return
    await fetch('/api/products?id=' + id, { method:'DELETE' })
    load()
  }

  function logout(){
    localStorage.removeItem('deryam_admin')
    router.push('/admin/login')
  }

  if(!ready) return <div className="loginPage"><div className="loginBox">Yükleniyor...</div></div>

  return (
    <>
      <Header />
      <div className="adminWrap">
        <div className="adminLinks"><a href="/admin/siparisler">Siparişler</a><a href="/admin/raporlar">Raporlar</a><a href="/admin/kuponlar">Kuponlar</a><a href="/admin/odemeler">Ödeme Ayarları</a></div><div className="sectionTitle">
          <h2>Yönetim Paneli V5 Stabil</h2>
          <button className="btn" onClick={logout}>Çıkış Yap</button>
        </div>

        <div className="stats">
          <div className="stat"><b>{products.length}</b><span>Toplam Ürün</span></div>
          <div className="stat"><b>{products.reduce((a,p)=>a+p.stock,0)}</b><span>Toplam Stok</span></div>
          <div className="stat"><b>Aktif</b><span>Ürün Düzenleme</span></div>
          <div className="stat"><b>Stabil</b><span>Prisma Yok</span></div>
        </div>

        <div className="adminGrid">
          <div className="panel">
            <h3>{editing ? 'Ürün Düzenle' : 'Yeni Ürün Ekle'}</h3><br/>
            {editing && <div className="notice">Düzenleme modundasın. Değişiklikleri yaptıktan sonra kaydet.</div>}
            <form className="formGrid" onSubmit={saveProduct}>
              <input placeholder="Ürün adı" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
              <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
                <option>Elbise</option><option>Etek</option><option>Büyük Beden</option>
              </select>
              <input placeholder="Satış fiyatı" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required/>
              <input placeholder="Eski fiyat" value={form.oldPrice} onChange={e=>setForm({...form,oldPrice:e.target.value})}/>
              <input placeholder="Stok" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})} required/>
              <input placeholder="Bedenler" value={form.sizes} onChange={e=>setForm({...form,sizes:e.target.value})}/>
              <input placeholder="Renkler" value={form.colors} onChange={e=>setForm({...form,colors:e.target.value})}/>
              <input placeholder="Etiket" value={form.badge} onChange={e=>setForm({...form,badge:e.target.value})}/>
              <input placeholder="Emoji veya fotoğraf yolu" value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/>
              <input type="file" accept="image/*" onChange={e=>e.target.files?.[0] && upload(e.target.files[0])}/>
              {uploading && <div className="notice">Fotoğraf yükleniyor...</div>}
              <textarea placeholder="Açıklama" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}></textarea>
              <button className="btn btnGold">{editing ? 'Ürünü Güncelle' : 'Ürünü Ekle'}</button>
              {editing && <button type="button" className="btn" onClick={()=>{setEditing(false);setForm(emptyForm)}}>İptal</button>}
            </form>
          </div>

          <div className="panel">
            <h3>Ürün Listesi</h3><br/>
            <table className="table">
              <thead><tr><th>Görsel</th><th>Ürün</th><th>Kategori</th><th>Fiyat</th><th>Stok</th><th>İşlem</th></tr></thead>
              <tbody>
                {products.map(p=>(
                  <tr key={p.id}>
                    <td><Thumb image={p.image}/></td>
                    <td>{p.name}</td>
                    <td>{p.category}</td>
                    <td>{p.price.toLocaleString('tr-TR')} TL</td>
                    <td>{p.stock}</td>
                    <td>
                      <button onClick={()=>startEdit(p)}>Düzenle</button>
                      {' '}
                      <button onClick={()=>remove(p.id)}>Sil</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="notice">Bu sürüm Prisma hatası olmadan çalışacak şekilde hazırlandı.</div>
          </div>
        </div>
      </div>
    </>
  )
}
