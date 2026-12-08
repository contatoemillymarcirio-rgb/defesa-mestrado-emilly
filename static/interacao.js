const stage = document.querySelector('figure');
const layer = document.createElement('div');
stage.append(layer);
const enlarge = document.querySelector('#enlarge');
let resourceFrame;
function position(element, box) {
  const [left, top, width, height] = box;
  Object.assign(element.style, {
    position:'absolute', left:left*100+'%', top:top*100+'%',
    width:width*100+'%', height:height*100+'%'
  });
}
function fitResource() {
  if (!resourceFrame) return;
  const box = resourceFrame.parentElement;
  const width = box.clientWidth, height = box.clientHeight;
  if (!width || !height) return;
  const scale = Math.min(1, width / (page === 32 ? 320 : 1220));
  Object.assign(resourceFrame.style,{width:width/scale+'px',height:height/scale+'px',transform:'scale('+scale+')'});
}
const screenRects = {"28": [0.04700100381679391, 0.3148, 0.4635379923664122, 0.45704000000000006]};

function mountScreen(title) {
  const trigger=document.createElement('button');
  trigger.type='button';
  trigger.className='screen-trigger';
  trigger.setAttribute('aria-label','Ampliar tela do aplicativo: '+title);
  position(trigger,screenRects[page]);
  layer.append(trigger);
  const host=document.createElement('div');
  host.className='resource screen-viewer expanded';
  host.hidden=true;
  const bar=document.createElement('div');
  bar.className='screen-tools';
  const viewport=document.createElement('div');
  viewport.className='screen-viewport';
  host.append(bar,viewport);
  layer.append(host);
  const image=document.createElement('img');
  image.alt=title;
  const frame=document.createElement('iframe');
  frame.title=title;
  frame.setAttribute('sandbox','allow-scripts');
  function button(label,action) {
    const b=document.createElement('button');
    b.type='button'; b.textContent=label; b.onclick=action;bar.append(b);return b;
  }
  const zoom=button('Ajustar à tela',()=>{
    viewport.classList.toggle('native');
    zoom.textContent=viewport.classList.contains('native')?'Ajustar à tela':'Tamanho original';
  });
  function display(key) {
    resourceFrame=null; viewport.replaceChildren(image);
    image.src='recursos/tela-'+key+'.webp'; viewport.classList.add('native');
    viewport.scrollTop=0; viewport.scrollLeft=0;
    zoom.hidden=false; zoom.textContent='Ajustar à tela';
  }
  button('Explorar recurso interativo',()=>{
    if (!frame.hasAttribute('src')) frame.src='recursos/'+page+'.html';
    viewport.classList.remove('native');viewport.replaceChildren(frame);
    resourceFrame=frame; zoom.hidden=true;fitResource();
  });
  function close() {
    host.hidden=true;resourceFrame=null;viewport.replaceChildren();
    enlarge.textContent='Ampliar recurso';trigger.focus();
  }
  button('Voltar ao slide',close);
  function open(){
    host.hidden=false;display(page);enlarge.textContent='Voltar ao slide';zoom.focus();
  }
  trigger.onclick=open;enlarge.onclick=()=>host.hidden?open():close();
}
function mountResources() {
  resourceFrame = null;
  layer.replaceChildren();
  // Slides 2–4 render the section strip in HTML. Subsequent chapters have it in the artwork.
  const referencesStart = sections[sections.length - 1][2];
  if (page > 5 && page < referencesStart) {
    const strip = document.createElement('div');
    strip.className = 'section-strip artwork-strip';
    strip.setAttribute('role', 'group');
    strip.setAttribute('aria-label', 'Seções da apresentação');
    strip.innerHTML = sectionButtons(page);
    layer.append(strip);
  }

  enlarge.hidden = !resources[page];
  enlarge.textContent='Ampliar recurso';
  if (screenRects[page]) {
    mountScreen(resources[page][1]);
  } else if (resources[page]) {
    const [box, title] = resources[page];
    const host = document.createElement('div');
    position(host,box);
    host.className='resource';
    const frame = document.createElement('iframe');
    frame.title=title;
    frame.setAttribute('sandbox','allow-scripts');
    frame.src='recursos/'+page+'.html';
    host.append(frame);
    layer.append(host);
    resourceFrame=frame;
    fitResource();
    enlarge.onclick=()=>{
      host.classList.toggle('expanded');
      enlarge.textContent=host.classList.contains('expanded')?'Voltar ao slide':'Ampliar recurso';
      fitResource();
    };
  }
  if (page === 22 || page === 23) {
    const forward = document.createElement('button');
    forward.type = 'button';
    forward.className = 'method-forward';
    forward.setAttribute('aria-label', page === 22 ? 'Ver a codificação' : 'Ver resultados por eixo');
    position(forward, [1215/1681, 842/945, 390/1681, 71/945]);
    forward.onclick = () => show(page + 1);
    layer.append(forward);
  }
  if (page === 12) {
    const steps = [
      [197, 14, 'Abrir a revisão sistemática da literatura'],
      [360, 18, 'Abrir a análise normativa'],
      [523, 21, 'Abrir a análise documental das fintechs'],
      [686, 13, 'Abrir a matriz de triangulação']
    ];
    for (const [top, destination, label] of steps) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'method-forward';
      button.setAttribute('aria-label', label);
      position(button, [75/1681, top/945, 1530/1681, 147/945]);
      button.onclick = () => show(destination);
      layer.append(button);
    }
  }
  mountSlideNote();
  if (links[page]) {
    const [box,url]=links[page];
    const a=document.createElement('a');
    a.href=url; a.target='_blank'; a.rel='noopener noreferrer';
    a.setAttribute('aria-label','Abrir o aplicativo completo no Streamlit');
    position(a,box);layer.append(a);
  }
}
new ResizeObserver(fitResource).observe(stage);

const evidence = [
  {
    label: 'Dados na concessão de crédito', scope: 'Banco Central · Open Finance',
    title: 'Como as fintechs usam dados para conceder crédito?',
    metrics: [['R$ 5,4 bilhões', 'em novos créditos'], ['≈ 6 milhões', 'de clientes beneficiados']],
    text: 'Entre 2021 e junho de 2025, fintechs usaram dados compartilhados pelo Open Finance para conceder crédito. O volume concedido mostra o alcance dessa aplicação. Como a empresa descreve o papel dos dados em seus relatórios?',
    source: 'Banco Central do Brasil, Relatório Integrado 2025, p. 106', url: 'https://www.bcb.gov.br/content/publicacoes/rig/RIG-2025.pdf#page=106'
  },
  {
    label: 'Fintechs entre as startups', scope: 'ABStartups · Brasil',
    title: 'As fintechs ocuparam o quarto lugar no levantamento',
    chartLabel: 'Quatro segmentos mais frequentes entre as startups ativas mapeadas',
    rows: [['Educação',10.1,'10,1%'],['Saúde e bem-estar',9.4,'9,4%'],['Software',8.8,'8,8%'],['Fintechs',8.7,'8,7%']],
    highlight: 'Fintechs',
    text: 'Das 3.650 startups ativas que participaram do mapeamento de 2025, 8,7% atuavam em finanças.',
    source: 'Elaboração a partir do ranking da ABStartups (2025), p. 8', url: 'https://abstartups.com.br/wp-content/uploads/Mapeamento-do-Ecossistema-de-Startups-2025.pdf#page=8'
  },
  {
    label: 'Escala dos pagamentos digitais', scope: 'Banco Central · Pix',
    title: 'O Pix chegou a 79,8 bilhões de transações em 2025',
    chartLabel: 'Transações Pix no Brasil · bilhões por ano',
    rows: [['2023',41.7,'41,7'],['2024',63.4,'63,4'],['2025',79.8,'79,8']],
    text: 'Em 2025, o Pix movimentou R$ 35,3 trilhões. Os valores abrangem todos os participantes do sistema brasileiro e situam o mercado em que as fintechs operam.',
    source: 'Adaptado do Banco Central, Relatório de Gestão do Pix, gráficos 2.1.1 e 2.1.2, p. 15', url: 'https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf#page=15'
  },
  {
    label: 'Intangíveis reconhecidos', scope: 'Mehnaz, Scott e Zang · Nova Zelândia',
    title: 'Que recursos aparecem na contabilidade?',
    chartLabel: 'Frequência de reconhecimento na amostra · três categorias selecionadas',
    rows: [['Software, sites, URLs e bases de dados',65,'65%'],['Goodwill',59,'59%'],['Marcas',17,'17%']],
    text: 'A primeira barra reúne quatro tipos de recurso em uma única categoria. As frequências indicam quantas observações registram cada categoria. Uma observação pode incluir várias delas.',
    source: 'Elaboração a partir de Mehnaz, Scott e Zang (2024), Tabela 3', url: 'https://mro.massey.ac.nz/server/api/core/bitstreams/8cffd230-4cef-4d49-a9a7-39f3bce0cf92/content#page=7'
  },
  {
    label: 'Intangíveis na gestão', scope: 'Neu et al.',
    title: 'Quais recursos os gestores percebem nas startups?',
    chartLabel: 'Menções pelos gestores entrevistados · dez startups de duas incubadoras',
    rows: [['Software',8,'8 de 10'],['Marca',7,'7 de 10'],['Cultura',7,'7 de 10']], max: 10,
    text: 'Os gestores identificaram esses recursos na operação. A maioria relatou que não utilizava indicadores formais para acompanhar seus intangíveis. Como reunir essas evidências na análise de uma fintech?',
    source: 'Elaboração a partir de Neu et al. (2025), seção 5.2', url: 'https://sou.ucs.br/etc/revistas/index.php/RBGI/article/download/13593/6378/50584#page=7'
  }
];
const axes = [
  {
    "label": "Contábil",
    "example": "Uma licença de software para uso interno pode ser reconhecida como ativo intangível quando atende aos critérios aplicáveis.",
    "source": "CPC 04 (R1), itens 8 e 21.",
    "definition": "O registro e o controle das operações que afetam o patrimônio e o resultado da empresa.",
    "purpose": "Permite identificar quais intangíveis a fintech reconhece no balanço e como mensura seu valor."
  },
  {
    "label": "Financeiro",
    "example": "A rentabilidade mede o desempenho da fintech. Para atribuir parte desse resultado ao software, é preciso que a empresa documente essa relação.",
    "source": "Dissertação, introdução e seção 1.1 · Martins e Lopes (2016) · Demuner et al. (2017).",
    "definition": "A aplicação dos recursos e os indicadores de desempenho, como rentabilidade e retorno sobre o investimento.",
    "purpose": "Permite verificar se a fintech documenta uma relação entre o uso de um intangível e o resultado financeiro observado."
  },
  {
    "label": "Estratégico",
    "example": "Duas fintechs podem usar o mesmo software de crédito e chegar a decisões diferentes conforme os dados disponíveis e a experiência das equipes.",
    "source": "Dissertação, pp. 12–15 · Neu et al. (2025).",
    "definition": "As escolhas da empresa e a forma como combina tecnologia, dados e conhecimento da equipe.",
    "purpose": "Ajuda a explicar como esses recursos sustentam serviços da fintech, como a análise de crédito, mesmo quando não aparecem separadamente no balanço."
  }
];
const sections = [
  ['Introdução','Contexto, três eixos, problema e objetivos',3,8],
  ['Revisão da literatura','Modelos de mensuração e proposições',9,10],
  ['Metodologia','Desenho da pesquisa e matriz de triangulação',11,13],
  ['Resultados das três etapas','Literatura, normas e documentos das fintechs',14,25],
  ['Framework e aplicação à XP Inc.','Eixos, fluxo de decisão e aplicação documental',26,28],
  ['Conclusão','Resposta à questão, limitações e pesquisas futuras',29,33],
  ['Referências','Fundamentos, procedimentos e normas',34,36]
];
const intro = document.createElement('section');
intro.className='intro-slide';intro.hidden=true;
stage.append(intro);

function sectionButtons(number) {
  return sections.slice(0, 6).map(([label, , first, last]) => {
    const current = number >= first && number <= last ? ' aria-current="step"' : '';
    return '<button type="button" data-first="'+first+'"'+current+'>'+label+'</button>';
  }).join('');
}

function header(number, title, lead='') {
  const tabs = sectionButtons(number);
  return '<div class="section-strip" role="group" aria-label="Seções da apresentação">'+tabs+'</div>'
    + '<span class="opening-number">'+String(number).padStart(2,'0')+'</span>'
    + '<h1>'+title+'</h1>'+(lead?'<p class="lead">'+lead+'</p>':'');
}
stage.addEventListener('click', event => {
  const button = event.target.closest('.section-strip button');
  if (button) show(Number(button.dataset.first));
});
function plot(item) {
  if (item.metrics) {
    return '<div class="credit-metrics">' + item.metrics.map(([value, label]) =>
      '<div><strong>'+value+'</strong><span>'+label+'</span></div>').join('') + '</div>';
  }
  const max = item.max || Math.max(...item.rows.map(row => row[1]));
  const bars = item.rows.map(([label, value, formatted]) => {
    const style = label === item.highlight ? ' class="chart-highlight"' : '';
    return '<div class="bar-row"><span>'+label+'</span><div class="bar-track" aria-hidden="true"><i'+style+' style="width:'+100*value/max+'%"></i></div><strong>'+formatted+'</strong></div>';
  });
  return '<small>'+item.chartLabel+'</small><div class="chart">'+bars.join('')+'</div>';
}
function makePicker(items, draw, name) {
  const group=intro.querySelector('.intro-buttons');
  group.setAttribute('aria-label',name);
  for(const [i,item] of items.entries()){
    const button=document.createElement('button');
    button.type='button';button.innerHTML='<span><b>'+item.label+'</b><small>'+item.scope+'</small></span>';
    button.setAttribute('aria-controls','intro-panel');
    button.onclick=()=>{for(const el of group.children)el.setAttribute('aria-pressed',String(el===button));draw(item);};
    group.append(button);
    if(i===0)button.click();
  }
}
const filmPath = 'abertura-fintechs.mp4';
let preparedFilm;

function prepareOpeningFilm() {
  if (!/^https?:$/.test(location.protocol)) return Promise.resolve(filmPath);
  if (!preparedFilm) {
    preparedFilm = fetch(filmPath)
      .then(async response => {
        if (!response.ok) throw new Error('Vídeo indisponível');
        const file = await response.blob();
        if (await file.slice(4, 8).text() !== 'ftyp') throw new Error('MP4 inválido');
        return URL.createObjectURL(file.slice(0, file.size, 'video/mp4'));
      })
      .catch(() => filmPath);
  }
  return preparedFilm;
}

function renderFilmOpening() {
  intro.innerHTML = header(3, titles[2])
    + '<div class="film-layout"><video class="opening-film" controls muted loop playsinline preload="auto" poster="abertura-video-poster.webp" aria-label="Da fila para pagar uma conta ao pagamento pelo celular"></video><div class="concept-bubbles" role="group" aria-label="Definições"></div></div>';
  const group = intro.querySelector('.concept-bubbles');
  for (const [i, [label, definition, source]] of [["Ativo intangível", "Recurso não monetário identificável, sem forma física, que a empresa controla e do qual espera benefícios econômicos. Uma licença de software pode ser um exemplo.", "CPC 04 (R1), itens 8 e 21."], ["Fintech", "Empresa que usa tecnologia para inovar na oferta de serviços financeiros, como pagamentos, crédito ou investimentos.", "Banco Central do Brasil."]].entries()) {
    const card = document.createElement('div');
    card.className = 'concept-bubble';
    const toggle = document.createElement('button');
    const panel = document.createElement('div');
    toggle.type = 'button';
    toggle.textContent = label;
    panel.className = 'concept-definition';
    panel.id = 'concept-' + i;
    panel.hidden = true;
    toggle.setAttribute('aria-controls', panel.id);
    toggle.setAttribute('aria-expanded', 'false');
    const text = document.createElement('p');
    text.textContent = definition;
    const ref = document.createElement('small');
    ref.textContent = source;
    panel.append(text, ref);
    toggle.onclick = () => {
      const open = panel.hidden;
      for (const other of group.querySelectorAll('button')) {
        other.setAttribute('aria-expanded', 'false');
        other.nextElementSibling.hidden = true;
      }
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    };
    card.append(toggle, panel);
    group.append(card);
  }
  const film = intro.querySelector('video');
  prepareOpeningFilm().then(source => {
    if (!film.isConnected) return;
    const start = url => {
      film.src = url;
      if (!reducedMotion.matches) film.play().catch(() => {});
    };
    if (source !== filmPath) {
      film.addEventListener('error', () => start(filmPath), {once:true});
    }
    start(source);
  });
}

function renderOpening(n) {
  const previousFilm = intro.querySelector('video');
  if (previousFilm) previousFilm.pause();
  intro.hidden=n<2||n>5; intro.replaceChildren();
  if (intro.hidden) return;
  if(n===2){
    prepareOpeningFilm();
    intro.innerHTML='<div class="section-strip artwork-strip" role="group" aria-label="Seções da apresentação">'+sectionButtons(n)+'</div><div class="toc-targets" role="group" aria-label="Sumário"></div>';
    const targets=intro.querySelector('.toc-targets');
    for (const [i,[label,summary,first,last]] of sections.entries()) {
      const button=document.createElement('button');
      button.type='button';
      button.setAttribute('aria-label',label+'. '+summary+'. Slides '+first+' a '+last);
      position(button,[53/1280,(155+73*i)/720,1172/1280,62/720]);
      button.onclick=()=>show(first);
      targets.append(button);
    }
    return;
  }
  if(n===3){ renderFilmOpening(); return; }
  if(n===4){
    intro.innerHTML=header(n,'Por que estudar os intangíveis das fintechs?','Fintechs usam dados, software e conhecimento para oferecer crédito e serviços de pagamento. Como identificar a contribuição desses recursos nas informações que as empresas divulgam?')+
    '<div class="intro-body"><article id="intro-panel" class="visual" aria-live="polite"></article><div class="intro-buttons" role="group"></div></div>';
    makePicker(evidence,item=>{
      intro.querySelector('article').innerHTML='<h2>'+item.title+'</h2>'+plot(item)+'<p>'+item.text+'</p><div class="source">Fonte: <a target="_blank" rel="noopener noreferrer" href="'+item.url+'">'+item.source+'</a></div>';
    },'Escolher uma das cinco evidências públicas');
    return;
  }
  intro.innerHTML = header(n, titles[n - 1]) + '<div class="axis-list"></div>';
  const list = intro.querySelector('.axis-list');
  list.innerHTML = '<div class="axis-heading"><span>Eixo</span><span>O que examina</span><span>Por que investigá-lo nas fintechs?</span></div>';
  const axisIcons = ["<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.55\"><path d=\"M3 8 12 3l9 5M4 9h16M6 11v7m4-7v7m4-7v7m4-7v7M3 21h18\"/></svg>", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.55\"><path d=\"M3 4v17h18M6 16l5-5 4 2 6-7m-5 0h5v5\"/></svg>", "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.55\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m16 8-2.5 5.5L8 16l2.5-5.5z\"/></svg>"];
  for (const [index,axis] of axes.entries()) {
    const item = document.createElement('details');
    item.name = 'exemplos-eixos';
    item.innerHTML = '<summary><strong>' + axis.label + axisIcons[index] + '</strong><span>' + axis.definition + '</span><span>' + axis.purpose +
      '</span></summary><div class="axis-example"><b>Exemplo</b><p>' + axis.example +
      '</p><small>' + axis.source + '</small></div>';
    list.append(item);
  }
}
