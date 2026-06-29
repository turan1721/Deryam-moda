import fs from 'fs'
import path from 'path'

export type Order = {
  id:string
  customer:string
  phone:string
  email:string
  total:number
  status:string
  cargo:string
  items:string[]
  createdAt:string
  isGuest?:boolean
}

const filePath = path.join(process.cwd(), 'data', 'orders.json')

export function getOrders(): Order[] {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}

export function saveOrders(orders: Order[]) {
  fs.writeFileSync(filePath, JSON.stringify(orders, null, 2), 'utf-8')
}
