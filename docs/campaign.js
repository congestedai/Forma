(() => {
  const sources = ['tiktok', 'patreon', 'github', 'youtube', 'shorts', 'instagram', 'google', 'bing']
  const clips = ['keys', 'wheels', 'vent']
  const params = new URLSearchParams(location.search)
  let source = params.get('utm_source')?.toLowerCase()
  if (!sources.includes(source)) {
    const host = document.referrer && new URL(document.referrer).hostname
    source = sources.find(name => host === name + '.com' || host.endsWith('.' + name + '.com'))
  }
  if (!source) return

  const clip = params.get('utm_content')
  const label = clips.includes(clip) ? source + '_' + clip : source
  const root = new URL('.', document.currentScript.src)
  for (const link of document.links) {
    const url = new URL(link.href)
    if ((url.origin === 'https://apps.microsoft.com' && url.pathname === '/detail/9MW9G4MGBXZL') || (url.origin === 'https://get.microsoft.com' && url.pathname === '/installer/download/9MW9G4MGBXZL')) {
      const id = url.searchParams.get('cid')
      if (id?.startsWith('af095_web_')) { url.searchParams.set('cid', id.replace('af095_web_', 'af095_' + label + '_')); link.href=url.href; continue }
      if (id?.startsWith('af094_web_')) { url.searchParams.set('cid', id.replace('af094_web_', 'af094_' + label + '_')); link.href=url.href; continue }
      if (!id?.startsWith('af090_web_')) continue
      url.searchParams.set('cid', id.replace('af090_web_', 'af090_' + label + '_'))
    } else if (url.href.startsWith(root.href) && (url.pathname.endsWith('.html') || url.pathname === root.pathname)) {
      if (url.pathname === location.pathname || link.hasAttribute('download')) continue
      url.searchParams.set('utm_source', source)
      if (clips.includes(clip)) url.searchParams.set('utm_content', clip)
    } else continue
    link.href = url.href
  }
})()
