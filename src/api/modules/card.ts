import { http } from '../http'
import type { CardVO, CardTxn } from '../types'

export async function getBalance() {
  return http.get<CardVO>('/svc/card/balance')
}

export async function listTxns() {
  return http.get<CardTxn[]>('/svc/card/txns')
}

export async function lossCard() {
  return http.post<void>('/svc/card/loss')
}

export async function unlossCard() {
  return http.post<void>('/svc/card/unloss')
}
