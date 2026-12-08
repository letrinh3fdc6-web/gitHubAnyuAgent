// The poster is the first paint, even when motion or data saving skips WebGL.
// Let the iframe own its module map and model preload when animation is requested.
(() => {
  const page = location.pathname.replace(/\/+$/, '') || '/'
  const desktop = document.documentElement.hasAttribute('data-anyu-app')
  const entry = page === '/' || page === '/home' ? 'home' : page === '/login' || page === '/register' ? 'auth' : ''
  if (entry && !desktop) {
    document.documentElement.dataset.anyuEntry = entry
    const poster = document.createElement('link')
    poster.rel = 'preload'
    poster.as = 'image'
    poster.type = 'image/webp'
    const narrow = matchMedia('(max-width: 900px)').matches
    poster.href = '/anyu-character/poster' + (narrow ? (entry === 'home' ? '-home-mobile' : '-mobile') : '') + '.webp'
    poster.fetchPriority = 'high'
    document.head.appendChild(poster)
    return
  }
  const state = page === '/' || page === '/home' ? 'vision'
    : ['/login', '/register', '/forgot-password', '/reset-password'].includes(page) ? 'mission' : ''
  if (!state) return
  const size = window.matchMedia('(max-width: 640px)').matches ? 'mobile' : 'desktop'
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'image'
  link.type = 'image/webp'
  link.href = '/anyu-stage/' + state + '-' + size + '.webp'
  link.fetchPriority = 'high'
  document.head.appendChild(link)
})()
