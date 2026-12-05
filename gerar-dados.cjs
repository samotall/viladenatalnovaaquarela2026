// Rode com `node gerar-dados.cjs` após adicionar/remover arquivos em cartas/.
// O catálogo agrupa documentos com o mesmo nome dentro de cada turma.
const fs = require('node:fs');
const path = require('node:path');
const turmas = ['2ano', '3ano', '4ano', '5ano'];
const extensoes = new Set(['.docx', '.doc', '.pptx', '.ppt', '.pdf', '.png', '.jpg', '.jpeg', '.gif', '.webp', '.mp4', '.webm']);
const outrosTrabalhos = new Set([
  '5ano/ANA CLARA N..pptx',
  '5ano/Bruce 1-10.pptx',
  '5ano/ester verissimo.pptx',
  '5ano/ian eduardo.pptx',
  '5ano/murilo.pptx'
]);
const dados = turmas.flatMap(turma => {
  const pasta = path.join(__dirname, 'cartas', turma);
  if (!fs.existsSync(pasta)) return [];
  const alunos = new Map();
  for (const arquivo of fs.readdirSync(pasta).filter(nome => !nome.startsWith('.'))) {
    if (!extensoes.has(path.extname(arquivo).toLowerCase())) continue;
    const nome = path.parse(arquivo).name.trim().toLocaleLowerCase('pt-BR');
    alunos.set(nome, [...(alunos.get(nome) || []), arquivo]);
  }
  return [...alunos.values()].map(arquivos => ({
    turma,
    categoria: arquivos.some(arquivo => outrosTrabalhos.has(`${turma}/${arquivo}`)) ? 'outros' : 'cartinhas',
    arquivos
  }));
});
fs.writeFileSync(path.join(__dirname, 'dados.js'),
  '/* Catálogo gerado dos arquivos em cartas/. */\nwindow.TRABALHOS = ' + JSON.stringify(dados, null, 2) + ';\n', 'utf8');
console.log(`Catálogo atualizado: ${dados.length} alunos.`);
