(() => {
  const state = {
    recipes: [
      { id:1, title:"Pão de Alho Crocante", time:"20 min", img:"https://as2.ftcdn.net/v2/jpg/15/70/28/65/1000_F_1570286514_v0yAGBX8ATKiG68D8vvGS7112r9xTEQ3.jpg", tags:["churrasco","pão","alho"], ingredients:["4 pães","4 dentes de alho","manteiga","salsinha" ] },
      { id:2, title:"Macarrão ao Sugo", time:"25 min", img:"https://as2.ftcdn.net/v2/jpg/15/40/65/15/1000_F_1540651540_DT05uDGuQ3cG94GJB7uXlRcTYt8LczPK.jpg", tags:["massa","tomate"], ingredients:["macarrão","molho de tomate","manjericão","sal"] },
      { id:3, title:"Panqueca Rápida", time:"15 min", img:"https://as1.ftcdn.net/v2/jpg/02/46/34/48/1000_F_246344839_VDKrO4SE6eTrRBBIqahLqqmSBfjuQ05l.jpg", tags:["lanche","doce"], ingredients:["farinha","leite","ovo","açúcar"] },
      { id:4, title:"Salada Colorida", time:"10 min", img:"https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop", tags:["salada","leve"], ingredients:["alface","tomate","cenoura","azeite"] },
      { id:5, title:"Omelete de Queijo", time:"8 min", img:"https://as2.ftcdn.net/v2/jpg/15/71/96/33/1000_F_1571963393_qvyGVSQ8WuGZLMPXdmUKzFGnNnFw5soA.jpg", tags:["rápido","ovo"], ingredients:["ovos","queijo","sal","pimenta"] },
      { id:6, title:"Bolo de Caneca", time:"3 min", img:"https://as2.ftcdn.net/v2/jpg/13/93/30/01/1000_F_1393300195_AeOKa5hQqyA0NcvpMzOfPZ8OcWO70RNe.jpg", tags:["micro-ondas","doce"], ingredients:["farinha","cacau","ovo","açúcar"] },
      { id:7, title:"Arroz Carreteiro", time:"40 min", img:"https://as1.ftcdn.net/v2/jpg/10/44/68/26/1000_F_1044682651_sgEAy99o22E2KmykH4opHVsbSbtuul1A.jpg", tags:["charque","carreteiro","arroz"], ingredients:["2 xícaras de arroz","250 g de carne seca/charque/linguiça","1 cebola, 2 dentes de alho","1 tomate","2 colheres de óleo","4 xícaras de água quente","Cheiro-verde, sal e pimenta"] },
      { id:8, title:"Pudim", time:"1 hora", img:"https://as2.ftcdn.net/v2/jpg/00/59/54/13/1000_F_59541397_fQmROMHjuMFYzhCx1w7SRoCtjnLanz0I.jpg", tags:["leite","doce","pudim","sobremesa"], ingredients:["1 lata de leite condensado","2 latas de leite (use a lata do condensado)","3 ovos","1 xícara de açúcar (para a calda)"] },
    ],
    safety: {
      phones: [
        {label:"Central 180 (24h)", number:"180"},
        {label:"Polícia (emergência)", number:"190"},
        {label:"Direitos Humanos", number:"100"}
      ],
      tips: [
        "Se estiver em risco imediato, saia para um local seguro e ligue 190.",
        "Conte a alguém de confiança e combine uma palavra-código.",
        "Guarde cópias de documentos e evidências em local seguro (ou na nuvem).",
        "Planeje uma rota de fuga e um ponto de encontro para você e filhos.",
        "Peça orientação sobre medidas protetivas (Lei Maria da Penha)."
      ]
    },
    logoClicks: 0,
    dark:false
  }

  const $ = (sel, el=document) => el.querySelector(sel)

  const recipesEl = $('#recipes')
  const searchEl = $('#search')
  const helpModal = $('#helpModal')
  const helpList = $('#helpList')
  const helpTime = $('#helpTime')
  const helpIntro = $('#helpIntro')
  const safetyBox = $('#safetyBox')
  const copyPhonesBtn = $('#copyPhones')
  const quickCallBtn = $('#quickCall')
  const copyBadge = $('#copyBadge')

  const renderRecipes = (items) => {
    recipesEl.innerHTML = items.map(r => `
      <article class="card" tabindex="0" role="button" aria-label="Abrir ${r.title}" data-id="${r.id}">
        <img src="${r.img}" alt="${r.title}" loading="lazy" />
        <div class="p">
          <div class="tag">${r.time} • ${r.tags.join(', ')}</div>
          <h3 style="margin:6px 0 0">${r.title}</h3>
        </div>
      </article>
    `).join('')
  }

  const openHelp = (recipe, stealth=false) => {
    helpList.innerHTML = recipe.ingredients.map(i=>`<li>${i}</li>`).join('')
    helpTime.textContent = recipe.time
    helpIntro.textContent = stealth ? 'Dicas especiais para deixar sua receita mais segura.' : 'Confira os detalhes da receita selecionada.'
    safetyBox.hidden = !stealth
    if (stealth) {
      const tipsUl = $('#safetyTips')
      tipsUl.innerHTML = state.safety.tips.map(t=>`<li>${t}</li>`).join('')
    }
    helpModal.setAttribute('aria-hidden','false')
    setTimeout(()=>$('#closeHelp').focus(),0)
  }

  const closeHelp = () => helpModal.setAttribute('aria-hidden','true')

  const filterRecipes = () => {
    const q = searchEl.value.trim().toLowerCase()
    if (q === '@ajuda' || q === 'ajuda' || q === 'help') {
      openHelp(state.recipes[0], true)
      return
    }
    const res = state.recipes.filter(r => (r.title + ' ' + r.tags.join(' ') + ' ' + r.ingredients.join(' ')).toLowerCase().includes(q))
    renderRecipes(res)
  }

  const maskScreen = () => {
    helpIntro.textContent = 'Confira os detalhes da receita selecionada.'
    safetyBox.hidden = true
  }

  const escapeNow = () => {
    try { localStorage.clear(); sessionStorage.clear(); } catch(e){}
    try { history.replaceState({}, '', '/'); } catch(e){}
    location.href = 'https://www.tudogostoso.com.br/';
  }

  document.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape') {
      const now = Date.now()
      const last = document._lastEsc || 0
      document._lastEsc = now
      if (now - last < 600) escapeNow()
    }
    if (e.altKey && (e.key.toLowerCase() === 'q')) escapeNow()
  })

  $('#logo').addEventListener('click', ()=>{
    state.logoClicks++
    if (state.logoClicks >= 5) {
      state.logoClicks = 0
      openHelp(state.recipes[1], true)
    }
    setTimeout(()=>{ state.logoClicks = 0 }, 1000)
  })

  let pressTimer
  $('#footer').addEventListener('mousedown', ()=>{ pressTimer = setTimeout(()=> openHelp(state.recipes[2], true), 1200) })
  $('#footer').addEventListener('mouseup', ()=> clearTimeout(pressTimer))
  $('#footer').addEventListener('mouseleave', ()=> clearTimeout(pressTimer))
  $('#footer').addEventListener('touchstart', ()=>{ pressTimer = setTimeout(()=> openHelp(state.recipes[2], true), 1200) }, {passive:true})
  $('#footer').addEventListener('touchend', ()=> clearTimeout(pressTimer))

  $('#escapeBtn').addEventListener('click', escapeNow)
  $('#filterBtn').addEventListener('click', ()=> alert('Filtros: tempo, categoria e dificuldade (em breve)'))
  $('#themeBtn').addEventListener('click', ()=>{
    state.dark = !state.dark
    document.documentElement.style.setProperty('--bg', state.dark ? '#0b1020' : '#faf9f7')
    document.documentElement.style.setProperty('--paper', state.dark ? '#0f172a' : '#ffffff')
    document.documentElement.style.setProperty('--ink', state.dark ? '#f8fafc' : '#222')
    document.documentElement.style.setProperty('--muted', state.dark ? '#9aa1af' : '#6b7280')
    document.body.style.transition = 'background .2s ease, color .2s ease'
    $('#themeBtn').textContent = state.dark ? 'Modo escuro' : 'Modo claro'
  })

  searchEl.addEventListener('input', filterRecipes)
  $('#okBtn').addEventListener('click', closeHelp)
  $('#closeHelp').addEventListener('click', closeHelp)
  $('#maskBtn').addEventListener('click', maskScreen)

  copyPhonesBtn.addEventListener('click', ()=>{
    const numbers = state.safety.phones.map(p => `${p.label}: ${p.number}`).join('\n')
    navigator.clipboard.writeText(numbers).then(()=>{
      copyBadge.textContent = 'Números copiados!'
      setTimeout(()=> copyBadge.textContent = 'Telefones prontos para copiar', 2000)
    })
  })

  quickCallBtn.addEventListener('click', ()=> location.href = 'tel:180')

  recipesEl.addEventListener('click', (e)=>{
    const art = e.target.closest('article[data-id]')
    if (!art) return
    const recipe = state.recipes.find(r=>r.id==art.dataset.id)
    openHelp(recipe)
  })

  renderRecipes(state.recipes)
})()


