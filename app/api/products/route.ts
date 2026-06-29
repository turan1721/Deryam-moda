import { NextResponse } from 'next/server'
import { getProducts, saveProducts } from '../../lib/products'

export async function GET(){
  return NextResponse.json(getProducts())
}

export async function POST(request: Request){
  const body = await request.json()
  const products = getProducts()
  const newProduct = {
    id: Date.now().toString(),
    name: body.name || 'Yeni Ürün',
    category: body.category || 'Elbise',
    price: Number(body.price || 0),
    oldPrice: body.oldPrice ? Number(body.oldPrice) : undefined,
    stock: Number(body.stock || 0),
    sizes: body.sizes || 'S, M, L',
    colors: body.colors || '',
    badge: body.badge || 'Yeni',
    image: body.image || '👗',
    images: [body.image || '👗'],
    description: body.description || ''
  }
  products.unshift(newProduct)
  saveProducts(products)
  return NextResponse.json(newProduct)
}

export async function PUT(request: Request){
  const body = await request.json()
  const products = getProducts()
  const updated = products.map(p => p.id === String(body.id) ? {
    ...p,
    name: body.name || p.name,
    category: body.category || p.category,
    price: Number(body.price || 0),
    oldPrice: body.oldPrice ? Number(body.oldPrice) : undefined,
    stock: Number(body.stock || 0),
    sizes: body.sizes || p.sizes,
    colors: body.colors || '',
    badge: body.badge || p.badge,
    image: body.image || p.image,
    images: [body.image || p.image],
    description: body.description || p.description
  } : p)
  saveProducts(updated)
  return NextResponse.json({ ok:true })
}

export async function DELETE(request: Request){
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  saveProducts(getProducts().filter(p => p.id !== id))
  return NextResponse.json({ ok:true })
}
