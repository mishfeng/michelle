import { handleCollect } from './collect.js'
import { handleDashboard } from './dashboard.js'
import { handlePreflight } from './cors.js'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (request.method === 'OPTIONS') {
      return handlePreflight(request)
    }

    if (request.method === 'POST' && url.pathname === '/collect') {
      return handleCollect(request, env)
    }

    if (request.method === 'GET' && url.pathname === '/analytics') {
      return handleDashboard(request, env)
    }

    return new Response('Not found', { status: 404 })
  },
}
