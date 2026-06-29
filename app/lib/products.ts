import fs from 'fs'
import path from 'path'

export type Product = {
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
  images?:string[]
  description:string
}

const filePath = path.join(process.cwd(), 'data', 'products.json')

export function getProducts(): Product[] {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}

export function getProduct(id:string): Product | undefined {
  return getProducts().find(p => p.id === id)
}

export function saveProducts(products: Product[]) {
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2), 'utf-8')
}
