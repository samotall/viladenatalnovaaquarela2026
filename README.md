# Vila do Papai Noel Digital

Site estático responsivo para a mostra de trabalhos de Natal do Ensino Fundamental I.

## Arquivos e pastas

- `index.html`, `styles.css`, `app.js`: página, identidade visual e interações.
- `dados.js`: catálogo que relaciona cada aluno à turma e aos arquivos.
- `gerar-dados.cjs`: reconstrói o catálogo olhando as pastas de cartas.
- `cartas/2ano`, `cartas/3ano`, `cartas/4ano`, `cartas/5ano`: trabalhos separados por turma.

## Atualizar o catálogo

Coloque novos arquivos na pasta da turma. Os formatos Word, PowerPoint, PDF, imagem e vídeo são aceitos. Depois, abra um terminal nesta pasta e rode:

```sh
node gerar-dados.cjs
```

O nome do arquivo vira o nome exibido no site (por exemplo, `Ana Clara Silva.docx` aparece como “Ana Clara Silva”). Arquivos Word e PowerPoint são oferecidos para abrir/baixar; PDF, imagem e vídeo são exibidos no modal. Se o mesmo aluno tiver Word e PowerPoint com nomes iguais, as opções aparecem em abas.

## Publicar

Para GitHub Pages: crie um repositório GitHub, envie todo o conteúdo desta pasta mantendo a estrutura de `cartas/`, e em **Settings → Pages** escolha publicar a branch principal pela raiz (`/(root)`). O endereço ficará disponível depois que a publicação concluir.

O GitHub Pages é público. Como esta versão inclui nomes e trabalhos de crianças, confirme com a escola/famílias que a publicação pública é permitida antes de ativá-la. Se precisar restringir o acesso, use uma hospedagem privada autenticada; GitHub Pages não oferece controle de acesso para o site.

O layout usa Google Fonts quando há internet e possui fontes locais de reserva.
