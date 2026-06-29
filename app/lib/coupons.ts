import fs from 'fs'
import path from 'path'

export type Coupon = {
  code:string
  type:string
  value:number
  active:boolean
}

const filePath = path.join(process.cwd(), 'data', 'coupons.json')

export function getCoupons(): Coupon[] {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'))
}

export function saveCoupons(coupons: Coupon[]) {
  fs.writeFileSync(filePath, JSON.stringify(coupons, null, 2), 'utf-8')
}
