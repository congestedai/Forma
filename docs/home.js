(() => {
  if (['#motion', '#nalu', '#build', '#contact'].includes(location.hash)) {
    location.replace('turn.html' + location.search + location.hash)
    return
  }
  const $ = selector => document.querySelector(selector)
  const lang = new URLSearchParams(location.search).get('lang')
  const pt = lang === 'pt' || (lang !== 'en' && /^pt\b/i.test(navigator.language))
  const switcher = $('.language')
  switcher.href = '?lang=' + (pt ? 'en' : 'pt') + location.hash
  const colors = {
    lagoon: 'Paquímetro verde com ajustes dourados',
    lunar: 'Paquímetro prateado com ajustes em grafite',
    vermilion: 'Paquímetro vermelho com cursor vinho e ajustes dourados'
  }
  if (pt) {
    document.documentElement.lang = 'pt-BR'
    document.title = 'Alien Forma · CAD 3D grátis para uso pessoal'
    for (const node of document.querySelectorAll('[data-pt]')) node.textContent = node.dataset.pt
    switcher.textContent = 'EN'
    switcher.lang = switcher.hreflang = 'en'
    const labels = {
      nav: 'Principal', '.language': 'English', '.finish': 'Escolha uma cor',
      '#manual': 'Endereço do site', '#downloads': 'Baixar o Alien Forma',
      '.product': 'Cores do paquímetro de 150 mm', '#slider': 'Abertura em milímetros',
      '.ms': 'Baixar o instalador da Microsoft Store para Windows x64',
      video: 'Montagem do paquímetro, testes digitais e três cores'
    }
    for (const [selector, label] of Object.entries(labels)) $(selector).setAttribute('aria-label', label)
    $('.label').textContent = 'Paquímetro / 150 mm'
    $('#finishImage').alt = colors.lagoon
    $('.ms img').alt = 'Baixar na Microsoft Store'
    $('#caliper').alt = 'Vista de cima. O bico móvel e a haste de profundidade se deslocam juntos.'
    $('.pair img').alt = 'Bicos fechados sobre um anel virtual de 40 mm'
    $('.last .wrap>img').alt = 'Paquímetro em verde, prata e vermelho'
  }

  function openCommercial() {
    if (location.hash === '#commercial') $('#commercial').open = true
    switcher.hash = location.hash
  }
  openCommercial()
  window.addEventListener('hashchange', openCommercial)
  $('a[href="#commercial"]').addEventListener('click', () => { $('#commercial').open = true })

  const ua = navigator.userAgent
  const mobile = navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(ua)
    || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
  if (mobile || !/Windows NT/i.test(ua)) {
    const store = $('.ms')
    store.href = 'https://apps.microsoft.com/detail/9MW9G4MGBXZL?cid=af095_web_top'
    store.setAttribute('aria-label', pt ? 'Ver na Microsoft Store' : 'View on Microsoft Store')
  }
  if (mobile) {
    $('#primary').hidden = true
    $('#copy').hidden = false
    $('#copy').addEventListener('click', async () => {
      const field = $('#manual')
      const feedback = $('#copyStatus')
      try {
        await navigator.clipboard.writeText(field.value)
        field.hidden = true
        feedback.textContent = pt ? 'Link copiado. Envie para o seu computador.' : 'Link copied. Send it to your computer.'
      } catch {
        field.hidden = false
        feedback.textContent = pt ? 'Selecione e copie o endereço abaixo.' : 'Select and copy the address below.'
        field.focus()
        field.select()
      }
      field.dispatchEvent(new Event('forma-copy-result'))
    })
  } else if (/Macintosh|Linux/i.test(ua) && !/CrOS/i.test(ua)) {
    $('#primary').href = $('.platforms a').href
    $('#primary span').textContent = pt ? 'Como instalar' : 'Installation guide'
    $('.platforms a').href = 'https://apps.microsoft.com/detail/9MW9G4MGBXZL?cid=af095_web_hero'
    $('.platforms a').textContent = 'Windows'
  }
  const picker = $('.finish')
  const preview = $('#finishImage')
  let request = 0
  picker.hidden = false
  picker.addEventListener('click', async event => {
    const choice = event.target.closest('button')
    if (!choice) return
    const id = ++request
    const next = new Image()
    next.src = '150/' + choice.dataset.img + '.webp'
    try { await next.decode() } catch {
      if (id === request) $('#finishName').textContent = pt ? 'Sem prévia' : 'Preview unavailable'
      return
    }
    if (id !== request) return
    preview.src = next.src
    preview.alt = pt ? colors[choice.dataset.img] : choice.dataset.alt
    $('#finishName').textContent = choice.getAttribute('aria-label')
    for (const button of picker.querySelectorAll('button')) button.setAttribute('aria-pressed', String(choice === button))
  })

  const slider = $('#slider')
  const slideInfo = $('#slideInfo')
  const help = slideInfo.textContent
  const retry = $('#retry')
  async function loadTravel() {
    retry.hidden = true
    slideInfo.textContent = pt ? 'Carregando o paquímetro…' : 'Loading the caliper…'
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch('150/poses.json', { signal: controller.signal })
      if (!response.ok) throw Error()
      const frames = await response.json()
      if (!Array.isArray(frames) || frames.length !== 51 || frames.some(x => typeof x !== 'string' || !x.startsWith('UklG'))) throw Error()
      slider.oninput = () => {
        $('#caliper').src = 'data:image/webp;base64,' + frames[slider.valueAsNumber / 3]
        $('#reading').textContent = slider.value + ' mm'
      }
      slideInfo.textContent = help
      slider.disabled = false
      if (slider.value !== '60') slider.oninput()
    } catch {
      slideInfo.textContent = pt ? 'Prévia indisponível. Tente de novo ou baixe a tabela abaixo.' : 'Preview unavailable. Retry or download the table below.'
      retry.hidden = false
    } finally {
      clearTimeout(timer)
    }
  }
  retry.onclick = loadTravel
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(item => item.isIntersecting)) {
        observer.disconnect()
        loadTravel()
      }
    }, { rootMargin: '200px 0px' })
    observer.observe($('#travel'))
  } else loadTravel()
})()

