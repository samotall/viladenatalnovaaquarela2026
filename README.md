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

O repositório já está preparado para GitHub Pages pelo workflow em `.github/workflows/pages.yml`. Para publicar, envie os arquivos desta pasta para a branch `main`. Comprima a pasta `cartas/` como `cartas-pacote.zip` na raiz do repositório; o workflow extrai as turmas no pacote e publica o site. Em **Settings → Pages**, selecione **GitHub Actions** como origem de publicação. Depois do primeiro envio, cada commit na branch `main` atualiza o site automaticamente.

O GitHub Pages é público. Como esta versão inclui nomes e trabalhos de crianças, confirme com a escola/famílias que a publicação pública é permitida antes de ativá-la. Se precisar restringir o acesso, use uma hospedagem privada autenticada; GitHub Pages não oferece controle de acesso para o site.

O layout usa Google Fonts quando há internet e possui fontes locais de reserva.

