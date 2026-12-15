import { apiFetch } from './api'

export async function obtenerNotificaciones() {
  const datos = await apiFetch(
    '/notifications',
    {},
    'No se pudieron obtener las notificaciones',
  )
  return datos.notifications ?? datos.items ?? datos ?? []
}

export async function obtenerConteoNoLeidas() {
  const datos = await apiFetch(
    '/notifications/unread-count',
    {},
    'No se pudo obtener el conteo de notificaciones',
  )
  return datos.count ?? datos.unreadCount ?? datos.unread ?? 0
}

export async function marcarNotificacionLeida(id) {
  return apiFetch(
    `/notifications/${id}/read`,
    { method: 'PUT' },
    'No se pudo marcar la notificación como leída',
  )
}

export async function marcarTodasLeidas() {
  return apiFetch(
    '/notifications/read-all',
    { method: 'PUT' },
    'No se pudieron marcar todas las notificaciones como leídas',
  )
}
