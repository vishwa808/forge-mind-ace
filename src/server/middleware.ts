import { defineEventHandler, getRequestURL, sendRedirect } from 'h3'

export default defineEventHandler((event) => {
  const headers = event.node.req.headers
  const proto = headers['x-forwarded-proto'] || headers['x-forwarded-proto']?.split(',')[0]
  
  // Redirect HTTP to HTTPS
  if (proto !== 'https') {
    const host = headers['host']
    const url = getRequestURL(event)
    const httpsUrl = `https://${host}${url.pathname}${url.search}`
    sendRedirect(event, httpsUrl, 301)
    return
  }
  
  // Set HSTS header for HTTPS enforcement
  event.node.res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload')
})