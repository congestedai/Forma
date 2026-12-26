(() => {
  // Only known, non-personal labels can follow visitors to another page.
  const channels = ['tiktok','patreon','github','youtube','shorts','instagram','google','bing','x','cults3d','mobile','facebook','reddit','qa']
  const clips = ['keys','wheels','vent','caliper','caliper_r6','r6']
  const params = new URLSearchParams(location.search)
  const root = new URL('.', document.currentScript.src)
  let source = params.get('utm_source')?.toLowerCase()
  if (!channels.includes(source)) {
    const host = document.referrer && new URL(document.referrer).hostname
    const domains = { 't.co':'x', 'twitter.com':'x', 'youtu.be':'youtube', 'google.com.br':'google', 'patreon.link':'patreon' }
    for (const channel of channels) domains[channel + '.com'] = channel
    const match = Object.keys(domains).find(domain => host === domain || host.endsWith('.' + domain))
    source = match ? domains[match] : ''
  }
  const clip = clips.find(value => value === params.get('utm_content')) || ''
  const label = source && clip ? source + '_' + clip : source
  const lang = params.get('lang')
  const handoff = params.get('utm_medium') === 'mobile' || source === 'mobile'
  const manual = document.querySelector('#manual')
  if (manual) {
    const pc = new URL(root)
    pc.searchParams.set('utm_source', source || 'mobile')
    if (source && source !== 'mobile') pc.searchParams.set('utm_medium', 'mobile')
    if (clip) pc.searchParams.set('utm_content', clip)
    if (['pt','en'].includes(lang)) pc.searchParams.set('lang', lang)
    manual.value = pc.href
  }
  const storePage = 'https://apps.microsoft.com/detail/9MW9G4MGBXZL'
  const installer = 'https://get.microsoft.com/installer/download/9MW9G4MGBXZL'
  for (const link of document.links) {
    if (link.hasAttribute('download') || link.getAttribute('href').startsWith('#')) continue
    const url = new URL(link.href)
    if ([storePage, installer].includes(url.origin + url.pathname)) {
      const id = url.searchParams.get('cid')
      if (!label || !/^af09[045]_web_/.test(id)) continue
      url.searchParams.set('cid', id.replace('_web_', '_' + label + '_'))
    } else if (url.href.startsWith(root.href) && (url.pathname.endsWith('.html') || url.pathname === root.pathname)) {
      if (source) url.searchParams.set('utm_source', source)
      if (handoff) url.searchParams.set('utm_medium', 'mobile')
      if (clip) url.searchParams.set('utm_content', clip)
      if (['pt','en'].includes(lang) && !url.searchParams.has('lang')) url.searchParams.set('lang', lang)
    } else continue
    link.href = url.href
  }

  // The normal links and campaign codes work independently of analytics.
  if (location.origin !== 'https://congestedai.github.io' ||
      !/^\/Forma\/(?:(?:index|INSTALACAO|MCP|TEMAS|VERSOES|SECURITY)\.html)?$/.test(location.pathname) ||
      ['#motion','#nalu','#build','#contact'].includes(location.hash) ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
      typeof fetch !== 'function') return

  const website = 'b89ee87f-cbdd-49ab-ba2d-1f438a8e2cfb'
  const hostname = location.hostname
  const path = location.pathname.replace(/\/index\.html$/, '/')
  const qa = source === 'qa'
  const query = new URLSearchParams()
  if (source) query.set('utm_source', source)
  if (handoff) query.set('utm_medium', 'mobile')
  if (clip) query.set('utm_content', clip)
  const url = path + (query.toString() ? '?' + query : '')
  const language = document.documentElement.lang
  const page = path.split('/').pop().replace('.html','') || 'home'
  function send(name, placement, action) {
    const payload = { website, hostname, url, language, title: document.title, referrer: '' }
    if (qa) payload.tag = 'qa'
    if (name || qa) {
      payload.name = qa ? 'QA - ' + (name || 'Page') : name
      payload.data = { page, placement: placement || page, action: action || 'view', source: source || 'direct-or-unknown', clip: clip || 'none', language, handoff: handoff ? 'mobile' : 'none' }
    }
    // No page query, referrer path, persistent ID, cookie or remote script.
    fetch('https://gateway.umami.is/api/send', {
      method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json', 'x-umami-website-id': website, 'x-umami-hostname': hostname },
      body: JSON.stringify({ type: 'event', payload })
    }).catch(() => {})
  }

  function activation(event) {
    if (!event.isTrusted || event.button !== (event.type === 'auxclick' ? 1 : 0)) return
    const link = event.target.closest?.('a[href]')
    if (!link) return
    const placement = link.closest('section[id], header, footer, .stage')
    const where = placement?.id || (placement?.classList.contains('stage') ? 'hero' : placement?.localName) || page
    const target = link.origin + link.pathname
    if (target === storePage || target === installer) {
      send('Microsoft Store', where, target === installer ? 'installer' : 'listing')
    } else if (link.hostname === 'github.com' && link.pathname.startsWith('/congestedai/Forma')) {
      const kind = link.pathname.includes('/releases/download/') ? 'file' : link.pathname.includes('/releases/') ? 'release' :
        link.pathname.endsWith('/LICENSE.txt') ? 'license' : 'repository'
      send('GitHub', where, kind)
    } else if (['www.patreon.com','patreon.com'].includes(link.hostname)) {
      send('Patreon', where, link.pathname.endsWith('179008209') ? 'caliper' : link.pathname.endsWith('178839304') ? 'launch' : 'creator')
    } else if (link.origin === location.origin && link.pathname === '/Forma/INSTALACAO.html' && page === 'home') {
      send('Install guide', where, link.hash === '#multicolor' ? 'multicolor' : link.hash === '#macos-and-linux-command-line' ? 'mac-linux' : 'guide')
    }
  }
  document.addEventListener('click', activation, true)
  document.addEventListener('auxclick', activation, true)
  document.querySelector('#manual')?.addEventListener('forma-copy-result', event => {
    send('PC link', 'hero', event.target.hidden ? 'copied' : 'manual')
  })
  document.querySelector('#film video')?.addEventListener('playing', () => send('Trailer', 'film', 'play'), { once:true })
  document.querySelector('#slider')?.addEventListener('change', () => send('Caliper', 'travel', 'move'), { once:true })
  const badges = document.querySelector('#downloads .badges')
  if (badges && 'IntersectionObserver' in window) {
    let visible = false
    function recordExposure() {
      if (visible && !document.hidden) {
        document.removeEventListener('visibilitychange', recordExposure)
        observer.disconnect()
        send('Buttons visible', 'downloads')
      }
    }
    const observer = new IntersectionObserver(items => {
      visible = items[items.length - 1].intersectionRatio >= 0.9
      recordExposure()
    }, { threshold: 0.9 })
    document.addEventListener('visibilitychange', recordExposure)
    observer.observe(badges)
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', () => send(), { once:true })
  else send()
})()

