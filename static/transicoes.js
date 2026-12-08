const chapterStarts = [1, 3, 9, 11, 14, 26, 29, 34];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let visiblePage = 0;
let transition = null;
let fallback = null;
let revision = 0;

function motionFor(from, to) {
  if (Math.abs(to - from) > 1) return 'jump';
  if (chapterStarts.includes(Math.max(from, to))) return 'chapter';
  return to > from ? 'next' : 'previous';
}

function displaySlide(target) {
  visiblePage = target;
  slide.src = target + '.webp';
  slide.alt = 'Slide ' + target + ' · ' + titles[target - 1];
  if (target === 29) slide.alt += " Objetivo geral. O framework proposto integra critérios contábeis, indicadores financeiros e evidências estratégicas para orientar a mensuração de ativos intangíveis em fintechs. Identificar os intangíveis. A leitura de 39 estudos e o exame de 21 fontes normativas fundamentaram a identificação de 42 elementos. Analisar os modelos. O VAIC examina a eficiência do capital intelectual, o EVA considera o custo do capital e o Intangible Assets Monitor avalia capacidades. Classificar os elementos. A classificação distinguiu 17 elementos contábeis, 9 financeiros e 16 estratégicos e foi aplicada a 30 observações empresa-ano. Sintetizar os resultados. A matriz 3 × 3 reuniu literatura, normas e documentos das fintechs. Essa síntese fundamentou as regras do framework implementado em Python e Streamlit.";
  if (target === 24) slide.alt += '. Presenças documentais por total de verificações em 30 observações empresa-ano. Estratégico: 71/480 (14,8%). Financeiro: 29/270 (10,7%). Contábil: 207/510 (40,6%), a maior frequência. Cada eixo reúne, respectivamente, 16, 9 e 17 elementos.';
  if (target === 22) slide.alt += ' : Base documental de seis fintechs, 2021 a 2025. A pesquisadora refinou as instruções de extração no NotebookLM ao longo de dez tentativas até chegar à tabela final. Conferência pela pesquisadora na fonte original e classificação segundo os 42 elementos da revisão e os critérios normativos.';
  if (target === 23) slide.alt += ' : Exemplo didático, Empresa X em 2022. Software, informação explícita, código 1. Amortização, política divulgada, código 1. VAIC, evidência insuficiente, código 0. Para obter o percentual, divide-se a soma dos códigos 1 pelo número de elementos do eixo vezes 30 observações, e multiplica-se por 100.';
  if (target === 12) slide.alt += ". Etapa 1. Revisão sistemática da literatura. Web of Science, Scopus e SPELL → RStudio e Bibliometrix → Mendeley e Excel → VOSviewer. 39 estudos, 42 elementos. Etapa 2. Análise normativa. Documentos oficiais → organização em Python → extração preliminar com NotebookLM → conferência dos dispositivos nas fontes oficiais. 21 normas e referências, 117 registros. Etapa 3. Análise documental das fintechs. Python e NotebookLM → extração de trechos dos relatórios → conferência manual pela pesquisadora → matriz em Excel → codificação 0/1. 6 fintechs, 30 observações empresa-ano. Integração. Triangulação e desenvolvimento do framework. Matriz 3 × 3 → regras de classificação e conexão → desenvolvimento em Python no VS Code → código no GitHub → aplicativo Streamlit. Framework operacional, em seis etapas.";
  showCover(target === 1);
  mountResources();
  slide.hidden = target >= 3 && target <= 5;
  slide.style.visibility = slide.hidden ? "hidden" : "";
  renderOpening(target);
  history.replaceState(null, '', '#' + target);
  if (target < titles.length) new Image().src = (target + 1) + '.webp';
}

async function show(n) {
  const target = Math.min(titles.length, Math.max(1, Math.trunc(n) || 1));
  if (visiblePage && page === target) return;
  page = target;
  menu.value = target;
  prev.disabled = target === 1;
  next.disabled = target === titles.length;
  const current = ++revision;
  transition?.skipTransition();
  fallback?.cancel();
  if (!visiblePage) {
    displaySlide(target);
    return;
  }
  const image = new Image();
  image.src = target + '.webp';
  try { await image.decode(); } catch { /* Allow the browser to retry when assigning the visible image. */ }
  if (revision !== current || visiblePage === target) return;
  const motion = motionFor(visiblePage, target);
  const sign = target > visiblePage ? 1 : -1;
  if (reducedMotion.matches) {
    displaySlide(target);
    return;
  }
  if (!document.startViewTransition) {
    displaySlide(target);
    fallback = stage.animate([{opacity:.65, transform:'translateX('+(sign*5)+'px)'},{opacity:1, transform:'none'}], {duration:260,easing:'ease-out'});
    return;
  }
  document.documentElement.dataset.motion = motion;
  document.documentElement.style.setProperty('--chapter-shift', sign * 12 + 'px');
  const active = document.startViewTransition(async () => {
    if (revision !== current) return;
    displaySlide(target);
    if (resourceFrame) {
      const frame = resourceFrame;
      await new Promise(resolve => {
        const timer = setTimeout(resolve, 220);
        frame.addEventListener('load', () => { clearTimeout(timer); resolve(); }, {once:true});
      });
    }
  });
  transition = active;
  active.finished.finally(() => { if (transition === active) transition = null; });
}
