export interface OrderLine {
  name: string
  ml: number
  qty: number
  lineTotal: number
}

export interface Order {
  customerName: string
  locality: string
  delivery: 'retiro' | 'envio'
  payment: 'efectivo' | 'transferencia'
  note: string
  lines: readonly OrderLine[]
  total: number
}
