const nextFrame = () => new Promise(requestAnimationFrame)
const notify = (type) => window.parent.postMessage({ type }, window.location.origin)
const reportFailure = () => notify('anyu:stage-error')
window.addEventListener('anyu:stage-error', reportFailure)
document.addEventListener('webglcontextlost', reportFailure, true)
const readyObserver = new MutationObserver(() => {
  if (document.body.dataset.gl_loading_end !== 'true') return
  readyObserver.disconnect()
  notify('anyu:stage-ready')
})
readyObserver.observe(document.body, { attributes: true, attributeFilter: ['data-gl_loading_end'] })

const container = document.getElementById('gl-canvas')
const hasStableViewport = () => {
  const rect = container?.getBoundingClientRect()
  return document.documentElement.clientWidth > 1 &&
    document.documentElement.clientHeight > 1 &&
    Boolean(rect && rect.width > 1 && rect.height > 1)
}

// Wait for layout changes instead of polling every animation frame indefinitely.
const waitForViewport = () => new Promise((resolve, reject) => {
  if (hasStableViewport()) return resolve()
  if (!container) return reject(new Error('Scene container is missing'))
  let observer
  const finish = (error) => {
    observer?.disconnect()
    clearTimeout(deadline)
    window.removeEventListener('resize', check)
    window.removeEventListener('anyu:stage-dispose', onDispose)
    error ? reject(error) : resolve()
  }
  const check = () => { if (hasStableViewport()) finish() }
  const onDispose = () => finish(new Error('Scene disposed before layout'))
  const deadline = setTimeout(() => finish(new Error('Scene viewport has no size')), 3000)
  window.addEventListener('anyu:stage-dispose', onDispose, { once: true })
  window.addEventListener('resize', check)
  if (typeof ResizeObserver === 'function') {
    observer = new ResizeObserver(check)
    observer.observe(container)
    observer.observe(document.documentElement)
  }
})

try {
  await waitForViewport()
  await nextFrame()
  document.body.dataset.anyuLoadingProgress = '10'
  document.body.dataset.anyuLoadingPhase = 'assets'
  await import('../_astro/index.astro_astro_type_script_index_0_lang.Cu0uHvXK.js?v=d7dd2b867f6a')
} catch (error) {
  readyObserver.disconnect()
  reportFailure()
  console.error('ANYU scene could not start', error)
}
