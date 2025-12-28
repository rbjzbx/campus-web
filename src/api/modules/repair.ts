import { http } from '../http'
import type { Repair, RepairProgressItem } from '../types'

export interface RepairCreateDTO {
  type: string
  dorm: string
  descText: string
  imageUrl?: string
}

export async function createRepair(body: RepairCreateDTO) {
  return http.post<number>('/svc/repair/create', body)
}

export async function listRepairs() {
  return http.get<Repair[]>('/svc/repair/list')
}

export async function getRepairProgress(id: number) {
  return http.get<RepairProgressItem[]>(`/svc/repair/${id}/progress`)
}

export async function updateRepairStatusAdmin(id: number, status: string) {
  return http.post<void>(`/admin/repair/status/${id}`, null, { params: { status } })
}

export async function updateRepairProgressAdmin(id: number, progressText: string) {
  return http.post<void>(`/admin/repair/progress/${id}`, null, { params: { progressText } })
}
