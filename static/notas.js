/* Coordinates use the same 900 × 506 reference frame as the slide artwork. */
const slideNotes = {
  15: {
    box: [591, 446, 269, 35], label: 'Seleção dos artigos',
    detail: 'Das 655 ocorrências brutas, 595 foram excluídas na triagem por título e resumo. As 60 ocorrências encaminhadas à leitura integral correspondiam a 59 publicações distintas. Após 20 exclusões por elegibilidade, 39 artigos compuseram a revisão. Em um controle paralelo, o processamento no RStudio reuniu 652 registros. Os arquivos de triagem disponibilizaram 643 títulos para o mapeamento geográfico.',
    source: 'Etapa 01, aba PRISMA FINAL.'
  },
  25: {
    box: [40, 431, 820, 47], label: '9 conexões contábil–estratégicas em 30 observações empresa-ano',
    summary: 'As demais modalidades, inclusive a integração dos três eixos, tiveram zero registros.',
    detail: 'O PagSeguro reuniu cinco conexões contábil–estratégicas, o BTG Pactual duas, o Banco Inter uma e a StoneCo uma. A XP apresentou a maior frequência estratégica no período (42,5%) e nenhum vínculo explícito entre os eixos pelos critérios da pesquisa.',
    source: 'Dissertação, Tabela 14. Etapa 03, aba RESULTADOS FINAIS.'
  },

};

function mountSlideNote() {
  const note = slideNotes[page];
  if (!note) return;
  const [x, y, w, h] = note.box;
  const box = document.createElement('div');
  box.className = 'slide-note' + (note.inline ? ' inline' : '') + (note.paragraph ? ' paragraph' : '');
  position(box, [x/900, y/506, w/900, h/506]);
  if (!note.paragraph) {
    const label = document.createElement('strong');
    label.textContent = note.label;
    box.append(label);
  }
  if (note.summary) {
    const summary = document.createElement('span');
    summary.textContent = note.summary;
    box.append(summary);
  }
  layer.append(box);
}
