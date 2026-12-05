/* Catálogo, filtros, busca e visualizador da mostra. */
(() => {
  const rotulos = { '2ano': '2º Ano', '3ano': '3º Ano', '4ano': '4º Ano', '5ano': '5º Ano' };
  const extensoes = /\.[^.]+$/;
  const normalizar = texto => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
  const nomeFormatado = arquivo => arquivo.replace(extensoes, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim().toLocaleLowerCase('pt-BR').replace(/(^|\s)\p{L}/gu, letra => letra.toLocaleUpperCase('pt-BR'));
  const trabalhos = (window.TRABALHOS || []).flatMap(item => item.arquivos.map(arquivo => ({
    nome: nomeFormatado(arquivo), arquivo, turma: item.turma, categoria: item.categoria || 'cartinhas',
    url: `cartas/${encodeURIComponent(item.turma)}/${arquivo.split('/').map(encodeURIComponent).join('/')}`,
    ext: (arquivo.split('.').pop() || '').toLowerCase()
  }))).reduce((alunos, trabalho) => {
    const chave = `${trabalho.categoria}|${trabalho.turma}|${normalizar(trabalho.nome)}`;
    if (!alunos.has(chave)) alunos.set(chave, { nome: trabalho.nome, turma: trabalho.turma, categoria: trabalho.categoria, arquivos: [] });
    alunos.get(chave).arquivos.push(trabalho);
    return alunos;
  }, new Map());
  const lista = [...trabalhos.values()].sort((a, b) => a.turma.localeCompare(b.turma) || a.nome.localeCompare(b.nome, 'pt-BR'));
  const grid = document.querySelector('#student-grid'), outrosGrid = document.querySelector('#other-student-grid'), busca = document.querySelector('#search');
  let turmaAtiva = 'all';
  const iconeArquivo = pessoa => pessoa.arquivos.some(a => ['mp4','webm','pptx','ppt'].includes(a.ext)) ? '🎬' : pessoa.arquivos.some(a => ['png','jpg','jpeg','gif','webp'].includes(a.ext)) ? '🖼' : '✉';
  function desenhar() {
    const termo = normalizar(busca.value.trim());
    const corresponde = p => (turmaAtiva === 'all' || p.turma === turmaAtiva) && normalizar(p.nome).includes(termo);
    const cartinhasVisiveis = lista.filter(p => p.categoria !== 'outros' && corresponde(p));
    const outrosVisiveis = lista.filter(p => p.categoria === 'outros' && corresponde(p));
    document.querySelector('#result-count').textContent = cartinhasVisiveis.length;
    document.querySelector('#other-result-count').textContent = outrosVisiveis.length;
    document.querySelector('#empty-state').hidden = cartinhasVisiveis.length !== 0;
    document.querySelector('#other-empty-state').hidden = outrosVisiveis.length !== 0;
    const criarCartoes = (pessoas, alvo) => alvo.replaceChildren(...pessoas.map((pessoa, i) => {
      const button = document.createElement('button'); button.className = 'student-card'; button.style.setProperty('--delay', `${Math.min(i * 45, 360)}ms`);
      button.innerHTML = `<span class="card-ribbon">${iconeArquivo(pessoa)}</span><span class="envelope"><span class="envelope-flap"></span><span class="envelope-seal">✦</span><span class="envelope-lines"></span></span><span class="student-name"></span><span class="student-grade">${rotulos[pessoa.turma] || pessoa.turma}</span>${pessoa.arquivos.length > 1 ? '<span class="file-count">2 trabalhos</span>' : ''}`;
      button.querySelector('.student-name').textContent = pessoa.nome;
      button.setAttribute('aria-label', `${pessoa.nome}, ${rotulos[pessoa.turma]}. Abrir trabalho.`);
      button.addEventListener('click', () => abrirModal(pessoa)); return button;
    }));
    criarCartoes(cartinhasVisiveis, grid);
    criarCartoes(outrosVisiveis, outrosGrid);
  }
  const modal = document.querySelector('#work-modal');
  function abrirModal(pessoa) {
    document.querySelector('#modal-name').textContent = pessoa.nome;
    document.querySelector('#modal-grade').textContent = rotulos[pessoa.turma] || pessoa.turma;
    const tabs = document.querySelector('#work-tabs'); tabs.replaceChildren();
    const mostrar = trabalho => {
      tabs.querySelectorAll('button').forEach(b => { const ativo = b.dataset.file === trabalho.arquivo; b.classList.toggle('active', ativo); b.setAttribute('aria-selected', ativo); });
      const viewer = document.querySelector('#viewer'); viewer.replaceChildren();
      const arquivo = trabalho.arquivo.toLowerCase();
      const aba = /\.(mp4|webm|pptx|ppt)$/i.test(arquivo) ? '🎬 Apresentação (PowerPoint)' : '📜 Cartinha (Word)';
      const botaoAtivo = [...tabs.children].find(b => b.dataset.file === trabalho.arquivo); if (botaoAtivo) botaoAtivo.setAttribute('aria-label', aba);
      const office = ['docx','doc','pptx','ppt'].includes(trabalho.ext);
      const arquivoUrl = new URL(trabalho.url, location.href).href;
      const officeUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(arquivoUrl)}`;
      if (office) {
        const frame = document.createElement('iframe');
        frame.src = officeUrl;
        frame.title = `${aba} de ${pessoa.nome}`;
        frame.allowFullscreen = true;
        viewer.append(frame);
      }
      else if (trabalho.ext === 'pdf') { const frame = document.createElement('iframe'); frame.src = trabalho.url; frame.title = `Cartinha de ${pessoa.nome}`; viewer.append(frame); }
      else if (['png','jpg','jpeg','gif','webp'].includes(trabalho.ext)) { const img = document.createElement('img'); img.src = trabalho.url; img.alt = `Trabalho de ${pessoa.nome}`; img.className = 'work-image'; viewer.append(img); }
      else if (['mp4','webm'].includes(trabalho.ext)) { const video = document.createElement('video'); video.src = trabalho.url; video.controls = true; video.autoplay = true; video.playsInline = true; viewer.append(video); }
      else { const aviso = document.createElement('div'); aviso.className = 'unsupported'; aviso.textContent = ['docx','doc','pptx','ppt'].includes(trabalho.ext) ? 'Este documento do Office está pronto para abrir ou baixar. Toque no botão abaixo para acessá-lo.' : 'Este formato pode ser aberto ou baixado pelo botão abaixo.'; viewer.append(aviso); }
      const abrir = document.querySelector('#open-file');
      abrir.href = office ? officeUrl : trabalho.url;
      if (office) abrir.removeAttribute('download');
      else abrir.download = trabalho.arquivo;
    };
    pessoa.arquivos.forEach((trabalho, i) => { const b = document.createElement('button'); b.className = 'work-tab'; b.setAttribute('role', 'tab'); b.dataset.file = trabalho.arquivo; b.textContent = /\.(mp4|webm|pptx|ppt)$/i.test(trabalho.arquivo) ? '🎬 Apresentação (PowerPoint)' : '📜 Cartinha (Word)'; b.addEventListener('click', () => mostrar(trabalho)); tabs.append(b); if (i === 0) mostrar(trabalho); });
    if (pessoa.arquivos.length === 1) tabs.hidden = true; else tabs.hidden = false;
    modal.showModal();
  }
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => { turmaAtiva = button.dataset.grade; document.querySelectorAll('.filter').forEach(b => { const active = b === button; b.classList.toggle('active', active); b.setAttribute('aria-pressed', active); }); desenhar(); }));
  busca.addEventListener('input', desenhar);
  document.querySelector('#clear-search').addEventListener('click', () => { busca.value = ''; turmaAtiva = 'all'; document.querySelector('[data-grade="all"]').click(); busca.focus(); });
  document.querySelector('#close-modal').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => { const video = modal.querySelector('video'); if (video) video.pause(); });
  const toast = document.querySelector('#toast'); let toastTimer;
  document.querySelector('#share').addEventListener('click', async () => {
    const shareData = { title: document.title, text: 'Venha visitar a Vila do Papai Noel Digital!', url: location.href };
    try { if (navigator.share) await navigator.share(shareData); else { await navigator.clipboard.writeText(location.href); toast.textContent = 'Link da vila copiado para compartilhar!'; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2800); } } catch (erro) { if (erro.name !== 'AbortError') { toast.textContent = 'Copie o endereço desta página para compartilhar.'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2800); } }
  });
  document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); busca.focus(); } });
  desenhar();
})();

