# Checkpoint de continuidade — Site do Colégio Estadual Euzébio da Mota

Data do checkpoint: 30 de novembro de 2026
Projeto: `SITEDOEUZEBIO`  
Diretório absoluto: `C:\Users\rafae\OneDrive\Desktop\SITEDOEUZEBIO`

## Regra essencial de continuidade

Durante cada sessão de trabalho neste projeto, registre no checkpoint as decisões, alterações, arquivos afetados, verificações e pendências conforme o trabalho avançar; não espere a sessão terminar. Atualize também esta regra sempre que necessário para que qualquer outra IA que leia o checkpoint saiba que deve documentar o progresso enquanto trabalha.

## Auditoria final de 9 de novembro de 2026 — atualização em 30 de novembro

- **Domínio público confirmado pelo usuário:** `https://sitedoeuzebio.vercel.app/`. Em 30 de novembro de 2026, os endereços `canonical`, `og:url`, imagens de compartilhamento, `sitemap.xml` e `robots.txt` foram alinhados ao Vercel. O remoto Git continua no GitHub como origem do código.
- **Seleção de texto:** o bloqueio global de seleção e cópia foi reinstaurado em Premiações em 30 de novembro de 2026.
- **Conferência pública:** o site Vercel e os destinos externos não puderam ser acessados durante a auditoria. Conferir a versão publicada e os links externos quando a rede estiver disponível.

As verificações locais e as correções desta auditoria estão registradas no final do documento, na seção “Auditoria final — início e inventário”.

## 1. Objetivo principal

O projeto é um site institucional estático do Colégio Estadual Euzébio da Mota, construído principalmente com HTML, CSS e JavaScript. O histórico abaixo registra as mudanças de conteúdo e identidade visual. As atualizações mais recentes também removeram uma foto da Galeria e de outras ocorrências, bloquearam a seleção/cópia de texto em todas as páginas e removeram o botão e os links da Pesquisa de opinião, encerrada em 7 de novembro de 2026.

O objetivo visual estabelecido é manter todas as páginas coerentes com o `index.html`, sobretudo em:

- largura e distribuição dos footers;
- estrutura dos banners internos;
- alinhamento e posição dos títulos;
- espaçamento entre seções e footer;
- cores de destaque consistentes;
- comportamento responsivo;
- ausência de blocos “Última atualização”.

Estado atual: o domínio público configurado no código é o Vercel. A página de Premiações tem a categoria “Trabalhos dos alunos”, alimentada por `dados/premiacoes.js` e com PDFs armazenados em `premiacoes/trabalhos-realizados/`; seleção e cópia permanecem bloqueadas globalmente, inclusive nessa página. A página de Eventos mantém categoria e ano nos dados/filtros, mas oculta visualmente as etiquetas de categoria; o lightbox oferece zoom ampliado e rolagem horizontal. A página de AEE apresenta a definição do serviço, sua diferença em relação a apoios escolares e referências legais oficiais. A Pesquisa de opinião foi encerrada em 7 de novembro de 2026; o botão, o link externo e os recursos de posicionamento associados foram removidos.

## 2. Contexto importante

### Estrutura e tecnologia

- Site estático, sem framework ou etapa de build identificada.
- CSS global principal: `style.css`.
- CSS compartilhado pelas páginas internas novas: `paginas.css`, que importa `style.css`.
- CSS de Ensino Técnico: `ensino-medio/ensinomedio.css`, que também importa `../style.css`.
- CSS de Referências: `referencias/referencias.css`.
- CSS exclusivo da Biblioteca: `biblioteca/biblioteca.css`, que importa `../style.css`.
- JavaScript compartilhado: `comum.js`.
- Fontes: Archivo Black e Montserrat.
- Ícones: Font Awesome.

### Preferências visuais definidas pelo usuário

- Todos os footers existentes devem seguir a mesma estrutura, ordem dos blocos, largura, grade, tipografia e cores do `index.html`; preservar apenas os caminhos relativos necessários a cada página.
- A exceção anterior de grade para Privacidade, Referências e Acessibilidade foi removida em 7 de novembro de 2026, a pedido do usuário.
- As páginas detalhadas com somente o título no banner devem usar `top: 60%` e centralização óptica.
- Administração, Alimentos, Exatas, Humanas, Desenvolvimento de Sistemas, Gabriele e Marlene seguem atualmente o padrão de título único centralizado.
- Alimentos e Humanas usam tema laranja.
- Gabriele e Marlene usam tema azul, inclusive no footer e nos hovers dos cards.
- A Biblioteca usa o tema laranja institucional. Não reintroduzir a antiga paleta azul.
- O hero da Biblioteca não deve exibir o texto vertical “Colégio Estadual / Euzébio da Mota” nem a linha vertical decorativa que existiam na primeira versão.
- Os rótulos de `.detail-facts` como “Área”, “Modalidade”, “Duração e turno” e “Matrícula” são elementos `<dt>`, não `<h2>`.
- Não deve existir texto “Última atualização” em nenhuma página.
- Remover elementos diretamente do HTML, sem deixar blocos vazios ou margens residuais.

### Worktree e segurança

O repositório já estava amplamente modificado antes e durante esta conversa. Há muitos arquivos modificados/adicionados e muitas imagens originais marcadas como removidas. Essas alterações pertencem ao usuário e não devem ser revertidas.

Regras importantes:

- Não usar `git reset --hard`, `git checkout --` ou qualquer restauração ampla.
- Não restaurar as imagens JPG/PNG marcadas como removidas sem pedido explícito.
- Não descartar arquivos adicionados ou mudanças não relacionadas.
- Antes de editar, executar `git status --short` e inspecionar o trecho atual do arquivo.
- Usar `apply_patch` para alterações manuais.

## 3. O que já foi feito

### 3.1 Página Desenvolvimento de Sistemas

Arquivo: `ensino-medio/desenvolvimento-de-sistemas.html`

- O banner contém apenas o título `Desenvolvimento de Sistemas`.
- O título usa `detail-hero-content-centered`.
- O `<body>` contém:

  ```html
  class="detail-page systems-detail-page title-only-detail-page"
  ```

- A posição vertical é controlada pelo padrão compartilhado `top: 60%`.
- A seção de próximos passos usa `detail-path-spaced`.
- O bloco de última atualização não existe.
- O footer foi padronizado com o do index, incluindo Referências e Redes sociais.

### 3.2 Página Administração

Arquivo: `ensino-medio/administracao.html`

- Removidos do banner:
  - “Ensino Técnico”;
  - “Gestão, liderança e visão estratégica para compreender o funcionamento das organizações”.
- Mantido apenas o título `Administração`.
- Título centralizado e posicionado em `top: 60%`.
- Aplicada compensação óptica responsiva para a direita.
- O `<body>` contém:

  ```html
  class="detail-page administration-detail-page title-only-detail-page"
  ```

- Removido “Última atualização: 26 de agosto de 2026”.
- A seção “Próximos passos / Como saber mais” recebeu `detail-path-spaced`.
- Footer padronizado com o index.

### 3.3 Página Alimentos

Arquivo: `ensino-medio/alimentos.html`

- Tema verde removido; a página usa o tema laranja padrão.
- Removidos do banner:
  - “Ensino Técnico”;
  - “Conhecimento aplicado à produção, à conservação, à segurança e à qualidade dos alimentos.”
- Mantido apenas o título `Alimentos`.
- Título centralizado com compensação óptica.
- O `<body>` contém:

  ```html
  class="detail-page food-detail-page title-only-detail-page"
  ```

- Removido o bloco de última atualização.
- A seção “Próximos passos / Como saber mais” recebeu `detail-path-spaced`, corrigindo o `padding-top: 0` anterior.
- Footer padronizado com o index.

### 3.4 Ensino Regular

Arquivo: `ensino-medio/ensinoregular.html`

- Removido “Ensino Médio” acima do título do banner.
- O link “Sobre” do header foi renomeado para “Ensino Regular”, mantendo `href="#sobre"`.
- Removido o bloco de última atualização.
- O espaço/faixa entre os cards de cursos e o footer foi eliminado.
- O footer encosta visualmente na seção final.

Estilos relevantes em `paginas.css`:

```css
.regular-areas.section {
  padding-bottom: 64px;
}
```

Existe ainda um seletor `.regular-page .site-updated` sem uso, pois o elemento foi removido. Ele não cria espaço, mas pode ser limpo futuramente.

### 3.5 Ensino Técnico

Arquivos:

- `ensino-medio/ensinotecnico.html`
- `ensino-medio/ensinomedio.css`

Alterações:

- Removido “Conheça o curso” dos três cards:
  - Desenvolvimento de Sistemas;
  - Administração;
  - Alimentos.
- Removido o bloco de última atualização.
- Corrigido o espaço entre a seção Cursos e o footer.
- Reduzido o `padding-bottom` da seção:

  ```css
  .technical-courses.section {
    padding-bottom: 64px;
  }
  ```

- O footer agora encosta visualmente na seção de cursos.
- Existe ainda um seletor `.technical-page .site-updated` sem uso; não causa espaço.

### 3.6 Página Exatas

Arquivo: `ensino-medio/exatas.html`

- Removidos do banner “Ensino Regular” e a descrição auxiliar.
- Mantido somente `Exatas`.
- Título centralizado, em `top: 60%`, com compensação óptica.
- O `<body>` usa `detail-page title-only-detail-page`.
- Removido o bloco de última atualização.
- A seção final recebeu `detail-path-spaced`.
- Footer padronizado com o index.
- Verificação visual em desktop concluída com sucesso.

### 3.7 Página Humanas

Arquivo: `ensino-medio/humanas.html`

- Removidos do banner “Ensino Regular” e a descrição auxiliar.
- Mantido somente `Humanas`.
- Título centralizado, em `top: 60%`, com compensação óptica.
- Tema verde removido; tudo usa o laranja padrão.
- O `<body>` atual é:

  ```html
  class="detail-page title-only-detail-page"
  ```

- Removido o bloco de última atualização.
- A seção final recebeu `detail-path-spaced`.
- Footer padronizado com o index.

### 3.8 Páginas Gabriele e Marlene

Arquivos:

- `projetos/clube-gabrielle.html`
- `projetos/clube-marlene.html`

Ambas usam:

```html
class="detail-page detail-blue title-only-detail-page"
```

Alterações compartilhadas:

- Removidos o eyebrow “Clube de Ciências” e a descrição auxiliar dos banners.
- Mantidos somente os títulos `Professora Gabriele` e `Professora Marlene`.
- Títulos centralizados, em `top: 60%`, com compensação óptica.
- Removidos os blocos de última atualização.
- Seções de participação receberam `detail-path-spaced`.
- Footers padronizados com o index.
- Tema azul aplicado a:
  - títulos e palavras em destaque;
  - eyebrows internos;
  - rótulos de `.detail-facts`;
  - ícones, números, bordas e botões;
  - hover da navegação;
  - hover dos cards;
  - foco de acessibilidade;
  - títulos e links do footer;
  - hover/active do botão de retorno ao topo do footer.

Estilos exclusivos ficam em `paginas.css`, sob o comentário:

```css
/* Tema azul exclusivo dos clubes das professoras Gabriele e Marlene. */
```

Seletores principais:

```css
.detail-blue .eyebrow,
.detail-blue .detail-facts dt

.detail-blue .nav-links a:hover
.detail-blue :focus-visible
.detail-blue .subject-card:hover
.detail-blue .footer-main h3
.detail-blue .footer-main a:hover
.detail-blue .footer-top:hover
.detail-blue .footer-top:active
```

A página da Marlene foi renderizada integralmente em desktop após a alteração. Não havia laranja residual visível. As duas imagens de hero usadas por Gabriele e Marlene existem no disco.

### 3.9 Cards de disciplinas

Arquivo: `paginas.css`

A seção de disciplinas foi compactada globalmente:

- quatro colunas no desktop;
- duas colunas em telas menores, inclusive celular, para evitar uma lista vertical muito alta;
- cards com altura e padding reduzidos;
- seção com padding vertical menor;
- headings com margem inferior reduzida.

Hover padrão dos cards:

- fundo laranja;
- texto branco;
- número/ícone em cor escura;
- sombra e deslocamento para cima.

Nas páginas `detail-blue` (Gabriele e Marlene), o hover é sobrescrito para azul.

### 3.10 Rótulos de informações rápidas

Arquivo: `paginas.css`

O seletor global abaixo deixa “Área”, “Modalidade”, “Duração e turno”, “Matrícula” etc. em laranja:

```css
.detail-facts dt {
  color: var(--warm);
}
```

Gabriele e Marlene sobrescrevem esses rótulos para `var(--club-blue)`.

### 3.11 Footers

O footer base vem de `style.css`:

```css
.footer-main {
  width: min(var(--layout-max), calc(100% - var(--layout-gutter)));
  grid-template-columns: 1.1fr 1.2fr 1fr 0.9fr 1fr 1.35fr;
  gap: 20px;
}
```

O footer compartilhado usa a mesma estrutura em todas as 22 páginas que possuem
footer: logo, identificação do Colégio, referências, redes sociais, autores,
orientadora e retorno ao topo. A grade, largura, espaçamentos, tipografia,
destaques e comportamento responsivo são definidos globalmente em `style.css`.
Os caminhos da logo e dos links mudam conforme a pasta da página; os destinos e
rótulos dos blocos permanecem equivalentes. A página offline continua sem
footer por ser uma tela autônoma de conexão indisponível.

### 3.12 Privacidade

Arquivos:

- `privacidade.html`
- `paginas.css`

Todo o fundo da área principal está branco, inclusive as faixas laterais:

```css
.privacy-page main,
.privacy-page .internal-main {
  background: var(--white);
}
```

O header de título e o footer continuam escuros, seguindo o padrão das páginas legais. O bloco de última atualização foi removido.

### 3.13 Remoção global de “Última atualização”

Todos os blocos de “Última atualização” foram removidos diretamente do HTML. Uma busca final por `Última atualização` não retornou ocorrências.

Arquivos dos quais esses blocos foram removidos durante esta conversa:

- `index.html`;
- `acessibilidade.html`;
- `privacidade.html`;
- `referencias/referencias.html`;
- `sobrenos/sobrenos.html`;
- `ensino-medio/ensinotecnico.html`;
- `ensino-medio/ensinoregular.html`;
- `ensino-medio/administracao.html`;
- `ensino-medio/alimentos.html`;
- `ensino-medio/exatas.html`;
- `ensino-medio/humanas.html`;
- `projetos/clube-de-ciencias.html`;
- `projetos/clube-gabrielle.html`;
- `projetos/clube-marlene.html`;
- `projetos/rpg.html`;
- `projetos/robotica.html`.

As frases “Recursos consultados em 26 de agosto de 2026”, “Fontes consultadas...” e “Documentos e serviços consultados...” de Referências foram preservadas, pois são datas de consulta das fontes, não avisos de atualização.

### 3.14 Biblioteca

Arquivos criados:

- `biblioteca/biblioteca.html`;
- `biblioteca/biblioteca.css`;
- cinco imagens WebP em `biblioteca/imgs-biblioteca/`.

A página contém:

- hero fotográfico com navegação própria, título, texto e link para o conteúdo;
- apresentação da Biblioteca;
- bloco visual “Aprender também é explorar”;
- três cards sobre acervo, estudo e descoberta;
- galeria com quatro fotografias e lightbox fornecido por `comum.js`;
- orientações de convivência e cuidado;
- footer com a mesma estrutura global usada no `index.html`.

Decisões visuais finais:

- a página usa o laranja institucional (`var(--warm)`, `var(--warm-light)` e `var(--warm-soft)`) em títulos, ícones, links, hovers e footer;
- fundos escuros usam `var(--ink)`, seguindo o verde-acinzentado das outras páginas;
- títulos internos usam Montserrat em peso 800, com a mesma linguagem tipográfica das páginas existentes;
- cards têm fundo branco, borda, sombra, `border-radius` e hover laranja com texto branco;
- a galeria usa a superfície clara `#eef0ec` com um radial laranja discreto;
- a paleta azul da primeira versão foi completamente removida do CSS;
- o hero não contém mais o texto vertical “Colégio Estadual / Euzébio da Mota” nem a linha vertical decorativa.

Imagens finais, todas em WebP com exatamente `600 × 399`:

- `biblioteca-acervo.webp`;
- `biblioteca-atendimento.webp`;
- `biblioteca-espaco-de-leitura.webp`;
- `biblioteca-globo.webp`;
- `biblioteca-livros.webp`.

Tratamento das imagens:

- as cinco fotografias originais tinham `4912 × 3264` em JPG;
- foram recortadas, redimensionadas e exportadas com o GIMP 3.2.4;
- `_DSC3945.JPG` tinha corrupção visual na faixa inferior; apenas a área íntegra foi aproveitada em `biblioteca-atendimento.webp`;
- `biblioteca-espaco-de-leitura.webp` foi escolhida como hero;
- os cinco JPGs originais foram removidos após validação direta das dimensões no GIMP;
- a pasta final contém apenas os cinco WebPs organizados com nomes descritivos.

Integração com a home:

- `index.html` recebeu uma seção `.home-library` imediatamente após o Tour 360° e antes de Contato;
- a seção usa `biblioteca-espaco-de-leitura.webp`, título, texto e botão para `biblioteca/biblioteca.html`;
- os estilos ficam em `style.css`;
- o bloco usa imagem à esquerda e painel `var(--ink)` à direita no desktop;
- ícone, eyebrow e trecho destacado do título usam laranja;
- no celular, imagem e conteúdo são empilhados;
- o container usa `border-radius: var(--radius)`, `box-shadow: var(--shadow)` e overflow oculto.

Validações executadas:

- página da Biblioteca renderizada integralmente em desktop de 1440 px;
- hero da Biblioteca validado em viewport real de 390 px por meio de iframe de diagnóstico;
- chamada da Biblioteca na home validada em desktop e em viewport real de 390 px;
- referências locais de HTML e CSS verificadas;
- todos os arquivos novos e alterados passaram pelo Prettier 3.6.2;
- `git diff --check` não encontrou erros de whitespace, somente avisos esperados de LF/CRLF.

## 4. Estado atual

Não há implementação em andamento. O último pedido concluído foi:

> Mudar as cores da Biblioteca e da chamada criada no `index.html` para o laranja já utilizado nas outras páginas e aproximar a página do estilo visual existente.

Resultado atual:

- a Biblioteca usa somente a paleta laranja institucional como destaque;
- não restam nomes de variáveis ou valores da antiga paleta azul em `biblioteca.css` ou no bloco `.home-library` de `style.css`;
- títulos internos, cards, superfícies e fundos escuros foram alinhados ao estilo das demais páginas;
- a chamada da Biblioteca aparece abaixo do Tour 360° na home e seu botão abre `biblioteca/biblioteca.html`;
- o hero da Biblioteca permanece sem o texto lateral e sem a linha vertical removidos a pedido do usuário;
- as versões desktop e celular foram renderizadas e revisadas;
- `git diff --check` não encontrou erros de whitespace, apenas avisos esperados de conversão LF para CRLF;
- os avisos do Chrome/Edge sobre criptografia, registro e geolocalização do Windows ocorreram durante screenshots headless, mas não são erros do site.

Capturas temporárias de validação foram gravadas em `C:\Users\rafae\AppData\Local\Temp`. Elas não fazem parte do projeto.

## 5. Arquivos e código envolvidos

### CSS principal

- `style.css`: estilos globais, footer base, navegação, botões, cards genéricos e responsividade global. Já estava modificado no worktree; preservar alterações existentes.
- `paginas.css`: estilos das páginas internas detalhadas, temas, disciplinas, clubes e Ensino Regular. O layout dos footers é compartilhado em `style.css`.
- `ensino-medio/ensinomedio.css`: página de Ensino Técnico; contém a correção do espaço final e o layout dos cards técnicos.
- `referencias/referencias.css`: layout da página Referências; o footer usa a grade global de `style.css`.
- `projetos/projetos.css`: estilos das páginas RPG, Robótica e Clube de Ciências; foi consultado, mas o tema dos clubes novos está em `paginas.css`.
- `sobrenos/sobrenos.css`: estilos da página Sobre Nós; já contém outras alterações do projeto.
- `biblioteca/biblioteca.css`: estilos exclusivos da Biblioteca, incluindo hero, apresentação, cards, galeria, orientações e responsividade. Importa `../style.css`.

### Páginas principais trabalhadas

- `index.html`: referência estrutural do footer e página principal.
- `ensino-medio/ensinotecnico.html`: listagem dos cursos técnicos.
- `ensino-medio/ensinoregular.html`: apresentação do Ensino Regular e cards Exatas/Humanas.
- `ensino-medio/desenvolvimento-de-sistemas.html`: curso detalhado.
- `ensino-medio/administracao.html`: curso detalhado.
- `ensino-medio/alimentos.html`: curso detalhado.
- `ensino-medio/exatas.html`: área detalhada.
- `ensino-medio/humanas.html`: área detalhada.
- `projetos/clube-gabriele.html`: clube detalhado com tema azul.
- `projetos/clube-marlene.html`: clube detalhado com tema azul.
- `privacidade.html`: página legal com fundo principal branco.
- `acessibilidade.html`: página legal com footer especial.
- `referencias/referencias.html`: referências e créditos.
- `biblioteca/biblioteca.html`: nova página da Biblioteca com tema laranja e galeria ampliável.

### Classes e seletores essenciais

- `.detail-page`: base das páginas detalhadas.
- `.title-only-detail-page`: posiciona banners de título único em `top: 60%` e aplica compensação óptica.
- `.detail-blue`: tema azul atualmente exclusivo de Gabriele e Marlene.
- `.detail-hero-content-centered`: centralização horizontal do conteúdo do banner.
- `.detail-path-spaced`: adiciona espaço antes das seções finais.
- `.detail-facts`: caixa de informações rápidas.
- `.detail-facts dt`: rótulos Área/Modalidade/etc.
- `.detail-subjects`, `.subject-grid`, `.subject-card`: seção e cards de disciplinas/estrutura.
- `.technical-courses.section`: seção final do Ensino Técnico.
- `.regular-areas.section`: seção final do Ensino Regular.
- `.footer-main`: grade e largura do footer.
- `.footer-reference`: coluna de referências.
- `.footer-top`: botão de retorno ao topo.
- `.library-page`: escopo da página da Biblioteca e de suas variáveis de tema.
- `.library-hero`, `.library-hero-content`: hero fotográfico da Biblioteca.
- `.library-card-grid`, `.library-card`: cards de conteúdo com hover laranja.
- `.library-gallery`, `.library-gallery-item`: galeria de fotografias com lightbox.
- `.library-guidance`: seção escura de orientações.
- `.home-library`: chamada da Biblioteca inserida na home abaixo do Tour 360°.

Código central de centralização atual:

```css
.title-only-detail-page .detail-hero-content {
  top: 60%;
}

.title-only-detail-page .detail-hero-content h1 {
  transform: translateX(clamp(8px, 2.4vw, 34px));
}
```

A compensação existe porque Archivo Black com `letter-spacing: -0.06em` parecia aproximadamente 34 px à esquerda mesmo com a caixa matematicamente centralizada.

## 6. Regras e restrições

1. Preservar o worktree sujo e todas as mudanças do usuário.
2. Não restaurar imagens originais removidas nem desfazer a troca para arquivos otimizados sem autorização.
3. Manter todos os footers com a mesma estrutura e aparência global do index.
4. Preservar caminhos relativos e links institucionais válidos em cada footer.
5. Manter Privacidade com todo o fundo do `<main>` branco.
6. Manter Alimentos e Humanas em laranja.
7. Manter Gabriele e Marlene em azul no conteúdo das páginas; os footers seguem a aparência compartilhada do site.
8. Não reintroduzir blocos “Última atualização”.
9. Não confundir `<dt>` de `.detail-facts` com `<h2>`.
10. Ao centralizar títulos de banners detalhados, usar o padrão compartilhado e não criar offsets isolados sem verificar visualmente.
11. Não remover datas de consulta das fontes na página Referências, salvo solicitação explícita.
12. Usar `apply_patch` para edições manuais e `rg` para buscas.
13. Validar alterações relevantes com `git diff --check` e, quando forem visuais, renderizar em desktop e celular.
14. Manter a Biblioteca no tema laranja institucional e não restaurar sua antiga paleta azul.
15. Manter o hero da Biblioteca sem texto vertical lateral e sem linha vertical decorativa.
16. Não restaurar os JPGs originais da Biblioteca sem solicitação explícita; os WebPs de `600 × 399` são os arquivos finais em uso.
17. Manter a chamada `.home-library` abaixo do Tour 360° e antes da seção Contato, salvo novo pedido do usuário.

## 7. Pendências e próximos passos

Não existe pendência funcional solicitada pelo usuário. Os próximos passos dependem do próximo pedido.

### Primeira ação ao retomar

1. Abrir este checkpoint.
2. Executar `git status --short` no diretório do projeto para confirmar que o estado não mudou.
3. Ler a nova solicitação do usuário e alterar somente os arquivos necessários, preservando todo o trabalho existente.

### Auditorias opcionais recomendadas, se o usuário pedir revisão geral

1. Fazer regressão responsiva em 390 px, 800 px e 1440 px para todas as páginas com `.title-only-detail-page`.
2. Verificar especialmente `Desenvolvimento de Sistemas` em celular. Uma captura antiga, anterior à padronização final, mostrou quebra agressiva da palavra “Desenvolvimento” e possível recorte lateral. Isso não foi solicitado nem corrigido definitivamente.
3. Testar visualmente o estado `:hover` dos cards de Gabriele e Marlene com automação de navegador; a regra CSS foi verificada, mas a captura final não simulou o ponteiro sobre os cards.
4. Remover CSS sem uso relacionado a `.site-updated`, `.detail-updated`, `.project-updated`, `.about-updated` e `.references-updated`, somente se houver autorização para limpeza. Esses seletores não criam espaço atualmente.
5. Verificar links sociais `href="#"`, que continuam como placeholders.
6. Revisar os textos temporários/Lorem ipsum dos clubes quando o conteúdo oficial estiver disponível.

## 8. Informações que não podem ser perdidas

- O usuário percebe desalinhamento óptico mesmo quando `text-align: center` estava correto; por isso existe o `translateX(clamp(8px, 2.4vw, 34px))`.
- O padrão vertical desejado para os banners detalhados de título único é `top: 60%`.
- A classe `detail-blue` aparece atualmente somente em Gabriele e Marlene. Os overrides azuis foram escritos usando essa classe.
- O hover padrão de `.subject-card` é laranja; `.detail-blue .subject-card:hover` é obrigatoriamente azul.
- No hover dos cards, o texto fica branco e o número/ícone continua escuro, conforme solicitação anterior.
- A seção de disciplinas usa quatro colunas no desktop e duas em telas menores para caber melhor após clicar no link do header.
- A ausência de “Última atualização” foi verificada com busca global no HTML.
- Ensino Técnico e Ensino Regular não têm mais a faixa de atualização entre a seção final e o footer.
- Os footers das 22 páginas usam agora a mesma composição e distribuição de blocos. A grade especial anterior das páginas legais e de Referências foi removida em 7 de novembro de 2026 a pedido do usuário.
- O fundo branco de Privacidade deve ser aplicado ao `main` inteiro e ao `.internal-main`; aplicar apenas ao container deixa faixas laterais acinzentadas.
- As imagens de hero de Gabriele e Marlene foram confirmadas no disco.
- A Biblioteca é acessada por `biblioteca/biblioteca.html` e usa `biblioteca/biblioteca.css`.
- A chamada da Biblioteca na home está entre o Tour 360° e Contato; o botão deve continuar apontando para `biblioteca/biblioteca.html`.
- A identidade visual final da Biblioteca é laranja, com fundos `var(--ink)` e superfícies claras alinhadas ao restante do site.
- O azul visto nas fotografias pertence ao ambiente físico fotografado; não existe mais paleta azul no CSS da Biblioteca.
- As cinco imagens finais da Biblioteca são WebP `600 × 399`; os JPGs originais foram removidos após validação no GIMP.
- `biblioteca-atendimento.webp` usa somente a parte íntegra da fotografia original, pois a faixa inferior do JPG estava corrompida.
- O hero da Biblioteca não deve recuperar o texto lateral nem a linha vertical removidos pelo usuário.
- Warnings de LF/CRLF são recorrentes no PowerShell/Git e não indicam falha de CSS ou HTML.

## INSTRUÇÃO PARA A IA QUE RECEBER ESTE DOCUMENTO

Este documento representa o estado do trabalho no momento em que a conversa anterior foi encerrada. Considere todas as informações, decisões, regras, arquivos e pendências descritas aqui como contexto de continuidade. Não reinicie o projeto nem refaça etapas já concluídas sem necessidade. Continue a partir do ponto indicado em “Estado atual” e “Pendências e próximos passos”. Caso novas informações fornecidas pelo usuário entrem em conflito com este documento, priorize sempre as instruções mais recentes do usuário.

## 9. Atualizacao — qualidade e responsividade das imagens

Data: 8 de setembro de 2026

### O que foi feito

- Identificada a causa do desfoque: imagens de 600 px estavam sendo ampliadas em monitores Full HD e TVs.
- Recuperadas fotos originais em alta resolucao do historico do projeto e exportadas para WebP otimizado.
- Criadas versoes de ate 3200 x 2126 para banners/herois e de 1600 px para conteudos e galerias.
- Adicionados srcset em imagens principais para o navegador escolher uma versao leve no celular e nitida em telas grandes.
- Atualizados os fundos responsivos dos herois da Home, Ensino, Projetos, RPG, Robotica, Sobre Nos e Biblioteca.
- Criadas versoes de maior resolucao para as cinco imagens da Biblioteca.
- Home e Biblioteca foram conferidas em 1920 x 1080; a Home tambem em 3840 x 2160.
- A verificacao confirmou que as referencias locais de imagens, CSS e links apontam para arquivos existentes.

### Pendencias

- Fazer uma revisao visual completa de todas as paginas em celular, Full HD e TV, caso necessario.
- Se novas fotos originais da Biblioteca forem disponibilizadas, avaliar a substituicao das versoes restauradas atuais.
- Capturas temporarias ficam em C:\\Users\\rafae\\AppData\\Local\\Temp e nao fazem parte do projeto.
- Verificar a velocidade do site (pois a animação de scrollar esta travando muito)

## 10. Atualização — desempenho da rolagem

Data: 9 de setembro de 2026

### O que foi feito

- Investigada a pendência de travamentos durante a rolagem, com medição automatizada no Edge/Chromium em 1920 × 1080 e 390 × 844.
- Identificado que, em Full HD, três fundos da home mudavam diretamente de aproximadamente 1000 px para 3200 px. Cards também tinham intervalos grandes entre as opções de 600 px e 3200 px, elevando o uso de memória após a melhoria de nitidez.
- Criadas versões intermediárias WebP de 1600 × 1063/1064 para conteúdo e de 1920 × 1276 para Full HD. Os WebPs de 3200 × 2126 foram preservados para telas 4K.
- Atualizados `srcset`, `sizes` e o preload da home para o navegador escolher a menor imagem adequada à área ocupada.
- Em `style.css`, os fundos de 1920 px são usados entre 1600 e 2559 px; os fundos de 3200 px passam a ser usados somente a partir de 2560 px.
- Em larguras intermediárias, a partir de 1200 px, os fundos usam as novas versões de 1600 px.
- A mesma separação 1920/3200 foi aplicada aos heróis de Clube de Ciências, RPG e Robótica em `projetos/projetos.css`.
- O desfoque compartilhado das superfícies de vidro foi reduzido de 30 px/145% para 14 px/125%, preservando o efeito com menor custo de composição.
- A animação `.reveal` foi reduzida de 0,7 s/24 px para 0,5 s/18 px e passou a usar `translate3d`.
- Em `comum.js`, entradas visíveis e efeitos de ponteiro/tilt passaram a ser agrupados com `requestAnimationFrame`, limitando atualizações ao ritmo de renderização do navegador.

### Validação

- Na medição Full HD da home, a rolagem ficou em 60 fps, sem quadros acima de 33 ms e com pior quadro de 16,8 ms. Antes do ajuste, havia quadro de 49,9 ms.
- O navegador confirmou o uso dos três fundos de 1920 × 1276 em Full HD e das versões menores no celular.
- Capturas do topo da home foram revisadas em 1920 × 1080 e 390 × 844.
- Todas as referências locais de HTML e CSS apontam para arquivos existentes.
- `node --check comum.js` e `git diff --check` passaram; permanecem apenas os avisos esperados de LF/CRLF.

### Observação futura

- Os dois mapas do Google e o visualizador local de PDF continuam como iframes com `loading="lazy"`. Em máquinas mais fracas, o carregamento desses componentes externos pode causar uma pausa isolada ao chegar perto deles. Alterar para carregamento somente após clique é uma opção futura, mas muda a experiência visual e não foi aplicado nesta etapa.

## 11. Atualização — menu móvel e grafia de Gabriele

Data: 9 de setembro de 2026

### O que foi feito

- Corrigida a ordem de empilhamento do cabeçalho compartilhado em `style.css`.
- A regra base de `.topbar` passou a usar `position: relative` e `z-index: 20`.
- Com isso, quando o menu responsivo é aberto, o painel de navegação permanece visualmente acima do título do hero, inclusive na home sobre “Colégio Estadual Euzébio da Mota”.
- A declaração duplicada de `position: relative` que existia mais abaixo em `style.css` foi removida, mantendo a configuração da `.topbar` centralizada em uma única regra.

### Validação

- O menu aberto foi testado no Edge/Chromium com viewport real de `390 × 844`.
- O teste confirmou que o menu sobrepõe a região do título na camada correta e recebe a interação nessa área.
- A página permaneceu sem overflow horizontal: largura do documento e do viewport iguais a `390 px`.
- `node --check comum.js` e `git diff --check` passaram; permanecem somente os avisos esperados de LF/CRLF.

### Grafia de Gabriele

- A correção de “Gabrielle” para “Gabriele” já estava concluída no código do site e não precisou ser refeita.
- O arquivo atual é `projetos/clube-gabriele.html`.
- Links internos, textos, classe de página, URL canônica e `sitemap.xml` usam “Gabriele”.
- Uma busca nos arquivos HTML, CSS, JavaScript e XML não encontrou ocorrências restantes de “Gabrielle”.

### Estado atual

- O ajuste solicitado está concluído e não há implementação ativa pendente desta etapa.

## 12. Atualização — consistência visual e conteúdo definitivo

Data: 10 de setembro de 2026

### O que foi feito

- Revisadas visualmente as 20 páginas do site em desktop (`1440 × 1000`) e celular (`390 × 844`), preservando as variações de cor intencionais.
- Corrigidos os títulos longos das páginas de Desenvolvimento de Sistemas, Administração e dos clubes para impedir cortes e quebras no meio de palavras em telas pequenas.
- Removidos textos `Lorem ipsum`, avisos de conteúdo temporário e painéis de “em atualização” em Sobre Nós, Humanas, Alimentos, RPG, Robótica, Gabriele e Marlene; informações variáveis agora orientam a consulta à equipe do colégio sem inventar dados.
- Substituída a imagem de computadores da página de Alimentos por uma composição editorial temática em WebP. A página de Referências identifica explicitamente a geração por IA e informa que a imagem não representa as instalações do colégio.
- Alimentos e Humanas receberam cartões de formação completos, alinhados ao padrão visual das demais páginas.
- Referências recebeu hero escuro, título em Archivo Black e hierarquia tipográfica compatível com o restante do site, sem alterar a composição especial do rodapé.
- Reduzidos os espaços verticais excessivos nas seções de iniciativas e encerramento de Sobre Nós.
- A página 404 recebeu chamada principal e rodapé completo.
- Parágrafos e itens de referências deixam de usar texto justificado em telas estreitas, evitando espaçamentos irregulares entre palavras.

### Validação

- Todas as páginas foram recapturadas após as alterações; os títulos longos também passaram por uma segunda captura móvel específica.
- Todas as referências locais de `href` e `src` apontam para arquivos existentes.
- `Prettier` e `git diff --check` passaram; permanecem apenas os avisos esperados de LF/CRLF.
- A busca global não encontrou `Lorem ipsum`, “Conteúdo temporário”, “Conteúdo em construção” nem avisos de conteúdo “em atualização” nos arquivos HTML.

### Estado atual

- A revisão de consistência solicitada está concluída.

## 13. Atualização — recorte do emblema do Clube de Ciências

Data: 10 de setembro de 2026

### O que foi feito

- O fundo azul-quadrado da imagem interna do Clube de Ciências foi removido com edição assistida por IA.
- O novo recorte transparente foi salvo em WebP com `840 × 840` e aproximadamente 71 KB; o JPEG original foi preservado.
- A moldura e a sombra retangulares foram removidas apenas dessa imagem, mantendo o emblema integrado ao fundo creme da página.
- O carregamento deixou de ser adiado porque a imagem aparece próxima ao início do conteúdo.
- As dimensões responsivas foram confirmadas em `420 × 420` no desktop e `340 × 340` no celular, sem corte ou deformação.

### Estado atual

- A substituição da imagem e a validação responsiva estão concluídas.

## 14. Atualização — compactação, âncoras e sequência dos headers

Data: 10 de setembro de 2026

### O que foi feito

- Os blocos de Sobre Nós foram compactados para que a navegação por âncoras não deixe o conteúdo principal cortado ou excessivamente afastado após um clique no header.
- As imagens da seção Iniciativas receberam mais distância em relação aos cards de texto, preservando uma separação visual clara no desktop e no celular.
- A mesma revisão de altura, espaçamento e âncoras foi aplicada às páginas do Ensino Técnico e do Ensino Regular.
- As páginas internas de Administração, Alimentos, Desenvolvimento de Sistemas, Exatas e Humanas receberam uma classe comum para manter os ajustes restritos às páginas de ensino.
- Em Desenvolvimento de Sistemas, a seção Disciplinas foi deliberadamente ampliada em vez de compactada, com cards e respiros maiores em todos os tamanhos de tela.
- A sequência dos links nos headers das páginas internas foi corrigida para acompanhar a ordem real do conteúdo: Informações aparece antes de Disciplinas ou Formação.
- Os headers das páginas de entrada do Ensino Técnico e do Ensino Regular também foram conferidos e já estavam na sequência correta.

### Validação

- Sobre Nós, Ensino Técnico, Ensino Regular e as cinco páginas internas foram revisados em `1440 × 1000` e `390 × 844`.
- Não foram encontrados cortes, sobreposições ou overflow horizontal nas capturas finais.
- Os arquivos alterados passaram pelo Prettier sem mudanças adicionais.

### Estado atual

- A compactação, a exceção ampliada de Disciplinas e a sequência dos headers estão concluídas em todas as páginas solicitadas.

## 15. Atualização — compactação da Home, Apoio e Biblioteca

Data: 10 de setembro de 2026

### O que foi feito

- A Home recebeu o mesmo padrão de compactação aplicado às páginas de ensino, com redução dos respiros das seções, banners, cards, Apoio, Biblioteca e contato.
- As seções da Home, Apoio e Biblioteca receberam margens de rolagem uniformes para que os títulos não fiquem cortados ao navegar pelo header.
- A página Apoio teve o hero reduzido e o conjunto formado por título, descrição e botão centralizado, seguindo a métrica visual dos outros heróis do site.
- Os cards, blocos de conteúdo, galerias e chamadas de Apoio e Biblioteca foram compactados em desktop, celular, Full HD e telas maiores.
- Na Home, a especificidade das regras de Apoio e Biblioteca foi corrigida para impedir que o padding geral das seções aumente novamente esses dois componentes.
- O retângulo de Apoio foi reduzido, incluindo ícone, respiros e cards internos; a Biblioteca voltou a usar `padding: 0`, deixando o conteúdo centralizado verticalmente sem faixas vazias.
- A ordem dos headers foi conferida com a ordem real das seções e já estava correta nas três páginas.
- Os links de Facebook dos rodapés de Apoio e Biblioteca passaram a usar o mesmo endereço real utilizado na Home.

### Conteúdo ainda não informado

- O site ainda não possui um endereço oficial de Instagram; os quatro acessos de Instagram dessas páginas continuam sem destino real.
- A página Apoio não informa horários, disponibilidade, responsáveis ou critérios operacionais confirmados e orienta o contato com a equipe pedagógica.
- A página Biblioteca não informa horários de funcionamento, catálogo, regras de empréstimo/devolução ou contato específico da equipe.
- Os textos de carregamento da previsão do tempo na Home são estados temporários substituídos pelo JavaScript, e não conteúdo editorial pendente.

### Validação

- As três páginas foram revisadas em `1440 × 1000` e `390 × 844`.
- Todas as âncoras do header existem, seguem a ordem do documento e abrem com `28 px` de margem superior.
- Nenhuma das páginas apresentou overflow horizontal.
- Após o refinamento final da Home, o bloco de Apoio caiu de `640 px` para `567 px` no desktop e de `1111 px` para `952 px` no celular; o bloco da Biblioteca caiu de `772 px` para `626 px` e de `866 px` para `752 px`, respectivamente.

### Estado atual

- A compactação, o posicionamento e a revisão dos headers estão concluídos; permanecem pendentes somente os dados institucionais que não podem ser preenchidos sem confirmação da escola.

## 16. Atualização — projetos dos Clubes de Ciências

Data: 16 de setembro de 2026

### Clube de Ciências geral

- Os cards da página `projetos/clube-de-ciencias.html` foram mantidos no formato original: foto, título, ícone e acesso direto às páginas de Gabriele e Marlene.
- A logo azul específica da professora Gabriele foi retirada da página geral e mantida somente em `projetos/clube-gabriele.html`.
- A página geral mantém o tema laranja institucional.

### Página da professora Gabriele

- A página `projetos/clube-gabriele.html` mantém sua identidade azul.
- O texto original da proposta foi preservado.
- Foi criada uma seção própria, separada por `<hr>`, com a logo azul maior à esquerda e texto provisório em Lorem ipsum à direita.
- Essa seção usa fundo branco padrão, sem círculo, borda ou fundo azul atrás da logo, e se reorganiza verticalmente no celular.

### Página da professora Marlene

- A página `projetos/clube-marlene.html` passou a usar laranja institucional em todos os elementos antes azuis: acentos, títulos, navegação, hover dos cards, cards de percurso, etapas, chamada final, rodapé, foco e controles.
- A página mantém a classe compartilhada `detail-blue` para preservar a estrutura, mas possui variáveis laranja específicas em `.marlene-page`; a página de Gabriele continua azul.
- O tema do navegador da página foi atualizado para `#c95a16`.
- A galeria foi reduzida a quatro cards representativos: Horta em pneus, Canteiro de cultivo, Estrutura de observação e Estufa.
- O card de Mudas em desenvolvimento foi removido, e o Canteiro de cultivo passou a usar `marlene-canteiro-02-600x399.webp`.
- A foto original `_DSC3829.JPG` foi preservada e exportada para WebP responsivo da Estufa em 600, 1600, 1920 e 3200 px.
- As imagens dos quatro cards são clicáveis e usam o lightbox compartilhado de `comum.js`, com ampliação, legenda, navegação e restauração de foco.
- Os botões `Saiba mais` usam `<details>` acessível, com texto provisório em Lorem ipsum, seta animada no hover e indicação de fechamento quando abertos.
- Os cards usam três colunas no desktop, duas em telas intermediárias e uma no celular. A galeria e a seção de cards usam fundo branco padrão.

### Ajustes adicionais desta continuidade

- A imagem temática gerada por IA da página de Alimentos foi removida, assim como suas referências em `referencias/referencias.html`; o WebP correspondente foi excluído.
- A página `404.html` teve CSS, logo, favicon e links corrigidos para funcionar quando a rota inexistente for exibida em subpastas publicadas.
- Os JPGs originais das fotos de Marlene foram preservados na pasta `projetos/imgs-projetos/imgs-clubedeciencias/imgs-marlene`; as versões WebP são derivadas para uso no site.

### Validação

- Caminhos das imagens usadas pela galeria foram conferidos no disco.
- `git diff --check` passou; os avisos de LF/CRLF continuam sendo os avisos esperados do PowerShell/Git.
- Não foram alteradas as identidades azuis específicas de Gabriele nem os demais clubes do projeto.

## 17. Atualização — laranja mais vivo no Clube de Ciências geral

Data: 16 de setembro de 2026

### O que foi feito

- O laranja da página geral `projetos/clube-de-ciencias.html` foi intensificado para ficar mais vivo e próximo da presença visual da página da Marlene.
- As variáveis próprias da página passaram a usar `#e9681b` como laranja principal e `#ff9a5c` como laranja claro para destaques, hovers e ícones.
- Divisor, sombra dos cards e estados de hover do botão de retorno ao topo também receberam o novo tom mais luminoso.
- A alteração ficou restrita ao escopo `.science-page`; as páginas de Gabriele e Marlene não tiveram suas variáveis alteradas nesta etapa.

### Validação

- `git diff --check` foi executado após a alteração.

## 18. Atualização — mural de eventos na Home

Data: 21 de setembro de 2026

### O que foi feito

- Inserida a seção `#eventos` como a primeira seção da Home, imediatamente após o hero e antes de `#sobre`.
- Criado um carrossel manual e acessível em `index.html`, com controles anterior/próximo, posição anunciada e suporte automático a novos cards.
- Como não foram fornecidas datas ou eventos oficiais, o card atual é apenas uma imagem de teste; nenhum compromisso foi inventado.
- Adicionado um comentário de manutenção no HTML: para publicar um evento, basta duplicar um `<article data-event-slide>` e atualizar data, título, texto e link. Não é necessário alterar o JavaScript.
- A lógica fica em `script.js`; os controles ficam desativados enquanto houver apenas um card e passam a funcionar ao inserir mais eventos. Cards fora da visualização recebem `inert`, evitando foco em conteúdo oculto.
- Os estilos responsivos e visuais ficam em `style.css`, seguindo o tema institucional laranja, verde-escuro e superfícies claras.
- O atalho para Eventos foi colocado no menu `Explorar`, preservando o espaço do cabeçalho em larguras intermediárias.
- Cards futuros podem receber fotografias próprias com a classe `has-event-image` e uma `<figure class="event-image">`; o CSS usa `object-fit: cover`, mantém o recorte responsivo e preserva o layout sem imagem para comunicados simples.
- As fotografias dos eventos devem ser salvas na pasta `eventos/`, na raiz do projeto, para ficarem fáceis de localizar no Explorador de Arquivos. A pasta contém um `.gitkeep` e uma foto horizontal do Clube de Ciências usada apenas como teste.
- O título da seção foi simplificado para `Eventos`. O card de teste é exclusivamente visual, sem texto de calendário, e sua imagem preenche toda a área disponível. A estrutura com data e texto continua disponível no CSS para futuros cards que precisem dessas informações.
- A seção foi compactada para ocupar menos altura na tela. O carrossel não possui limite fixo: todos os elementos adicionais com `data-event-slide` são incluídos automaticamente e podem ser navegados pelas setas.

### Validação

- `node --check script.js` e `git diff --check` passaram; os avisos de LF/CRLF permanecem esperados neste ambiente.

## 19. Tarefa prioritária para a próxima IA — auditoria e melhoria geral

Status: **PENDENTE — executar na próxima continuidade.**

A próxima IA que acessar este checkpoint deve executar a tarefa abaixo. Não deve apenas resumir o prompt ou apresentar recomendações: deve inspecionar o projeto, implementar as melhorias comprovadas, validar o resultado e registrar o trabalho neste checkpoint.

### Prompt de execução

> Você é um engenheiro front-end sênior, designer de interfaces e especialista em acessibilidade.
>
> Analise e melhore o projeto localizado em `C:\Users\rafae\OneDrive\Desktop\SITEDOEUZEBIO`.
>
> O projeto é um site institucional estático do Colégio Estadual Euzébio da Mota, construído com HTML, CSS e JavaScript puro. Não utilize frameworks nem crie uma etapa de build. Preserve todas as alterações existentes, não faça restaurações amplas e não invente informações sobre a escola.
>
> Faça uma auditoria completa de experiência do usuário, responsividade em 390 px, 768 px, 1440 px, 1920 px e 4K, acessibilidade WCAG, SEO técnico, performance de imagens/CSS/JavaScript, clareza do conteúdo, links quebrados, imagens ausentes e erros de console.
>
> Preserve a identidade visual atual: verde-escuro, laranja institucional, Montserrat, Archivo Black e Font Awesome. Preserve as exceções visuais intencionais de Gabriele, Marlene, Biblioteca e Clube de Ciências. Mantenha o carrossel de Eventos, com as imagens na pasta raiz `eventos/` e sem limite fixo de cards.
>
> Corrija os problemas encontrados usando alterações pequenas e organizadas. Não invente telefone, horários, redes sociais, datas de eventos ou outros dados institucionais. Quando faltar informação oficial, use uma formulação neutra e oriente o visitante a procurar a equipe do colégio.
>
> Verifique especialmente hierarquia de headings, textos alternativos, foco de teclado, menu móvel, `aria-label`, `aria-live`, `aria-expanded`, contraste, redução de movimento, lightbox, carrossel, `srcset`, `sizes`, `loading`, iframes, fontes externas, animações, listeners de ponteiro e JavaScript executado em páginas que não precisam dele.
>
> Verifique também `title`, `meta description`, canonical, Open Graph, Twitter Cards, sitemap, robots.txt, dados estruturados, links internos, página 404 e consistência do nome “Colégio Estadual Euzébio da Mota”.
>
> Depois de implementar as correções, execute `node --check script.js`, `git diff --check` e uma auditoria de todos os caminhos locais de imagens, links e arquivos. Quando possível, faça uma revisão visual em celular e desktop.
>
> Atualize este `CHECKPOINT-CONTINUIDADE.md` com a data, as alterações realizadas, os testes executados e as pendências que dependem de informações oficiais. Ao finalizar, informe exatamente quais arquivos foram alterados e por quê.

### Regra de conclusão

A tarefa só deve ser considerada concluída depois de implementar as melhorias necessárias, executar as validações e atualizar este checkpoint com os resultados. Se algum problema não puder ser resolvido sem informação oficial ou decisão do usuário, registrar o bloqueio com clareza em vez de inventar uma solução.

## 20. Atualização — altura e responsividade do carrossel de Eventos

Data: 23 de setembro de 2026

### O que foi feito

- Corrigida a expansão vertical do card de evento com imagem. A altura deixou de depender da proporção natural da fotografia e passou a usar `clamp(220px, 25vw, 350px)`, mantendo o carrossel compacto em celulares, tablets, desktops e telas grandes.
- A imagem do card agora ocupa a altura controlada pelo carrossel com `object-fit: cover`, preservando o recorte sem esticar a seção.
- Adicionado `min-width: 0` ao viewport, trilho e cards para impedir que conteúdos futuros ampliem a largura mínima do grid e reintroduzam rolagem horizontal.
- O `body` passou a usar `overflow-x: clip` como proteção adicional contra overflow lateral.

### Validação

- A altura do card foi conferida em `390 × 844`, `768 × 844`, `1440 × 1000`, `1920 × 1080` e `3840 × 2160`: respectivamente 220, 220, 350, 350 e 350 px.
- A largura do documento permaneceu igual à área útil do viewport em todos os tamanhos, sem overflow horizontal. O teste também foi repetido com cards duplicados no trilho para confirmar que os slides ocultos continuam recortados pelo viewport.
- `node --check script.js` e `git diff --check` foram executados com sucesso; os avisos de LF/CRLF permanecem esperados neste ambiente.

### Pendências

- A auditoria geral descrita na seção 19 continua pendente e deve ser executada em uma etapa própria; este ajuste tratou especificamente o carrossel e a responsividade solicitados.

## 21. Atualização — inclusão de novas fotos no carrossel

Data: 23 de setembro de 2026

- As instruções de manutenção do mural foram simplificadas diretamente em `index.html`: basta salvar a nova imagem em `eventos/`, duplicar um `<article data-event-slide>` e trocar `src`, `alt`, `width` e `height`.
- A lógica existente já navega por todos os artigos sem limite fixo, atualiza a posição anunciada e mantém os slides ocultos fora da navegação por teclado. Não é necessário alterar `script.js`.
- Adicionada a logo azul do Clube de Ciências da professora Gabriele em `eventos/logo-clube-de-ciencias-gabriele.webp` como segundo slide. O slide usa fundo azul e `object-fit: contain` para preservar a logo quadrada inteira.
- Em revisão automatizada, o carrossel exibiu `1 / 2`, habilitou o botão próximo, avançou para `2 / 2` e permaneceu sem overflow horizontal em `390 × 844`, `1440 × 1000` e `3840 × 2160`.

## 22. Atualização — logo da professora Marlene no card de clubes

Data: 23 de setembro de 2026

- Identificada a nova imagem `projetos/imgs-projetos/imgs-clubedeciencias/imgs-marlene/img-clubedeciencias-marlene.png`, com 1254 × 1254 px.
- O card da professora Marlene em `projetos/clube-de-ciencias.html` passou a usar essa logo no lugar da fotografia anterior, com texto alternativo específico e dimensões intrínsecas corretas.
- Criada uma regra específica em `projetos/projetos.css` com `object-fit: contain` e fundo claro, mantendo a logo quadrada inteira dentro do card responsivo.
- Atualizada a referência da logo da Gabriele em `projetos/clube-gabriele.html` para acompanhar os arquivos renomeados na pasta de imagens e evitar caminho quebrado.
- O card da professora Gabriele também passou a usar a logo azul correspondente. Os dois cards agora preenchem toda a área de imagem com fundo branco, sem deformar ou cortar as logos.

### Validação

- Os dois cards foram conferidos em `390 × 844`, `1440 × 1000` e `1920 × 1080`; as logos permaneceram inteiras, sem distorção ou overflow horizontal.
- `node --check script.js`, `node --check comum.js` e `git diff --check` passaram; os avisos de LF/CRLF permanecem esperados neste ambiente.

## 23. Atualização — substituição do carrossel de Eventos por cards

Data: 29 de setembro de 2026

### O que foi feito

- O carrossel da Home foi substituído por uma grade responsiva de cards, inspirada nos cards de registros da página da professora Marlene.
- Cada card agora apresenta foto, etiqueta, título e descrição breve, com as imagens abrindo no lightbox existente quando selecionadas.
- Os dois registros já disponíveis em `eventos/` foram reaproveitados como exemplos editáveis: o espaço do Clube de Ciências e a identidade visual do clube.
- Os controles, atributos e a lógica JavaScript exclusivos do carrossel foram removidos de `index.html`, `style.css` e `script.js`.
- O comentário de manutenção da Home foi atualizado para direcionar o cadastro de novos eventos para `eventos/eventos.js`.

### Validação

- `node --check script.js` passou.
- `git diff --check` passou; os avisos de conversão LF/CRLF permanecem esperados neste ambiente.
- Os caminhos das duas imagens usadas na seção foram conferidos e estão válidos.
- Não restaram referências aos seletores ou atributos antigos do carrossel.

### Pendências

- A seção ainda usa registros do Clube de Ciências porque não foram fornecidas fotos, títulos ou descrições de eventos oficiais. Novos cards podem ser adicionados no cadastro quando esse conteúdo estiver disponível.

## 24. Atualização — cadastro centralizado de eventos

Data: 29 de setembro de 2026

### O que foi feito

- Criado `eventos/eventos.js` como cadastro central dos cards da Home.
- A equipe responsável agora pode adicionar um evento salvando a imagem em `eventos/` e duplicando/preenchendo um único objeto no cadastro, sem duplicar HTML ou alterar o layout.
- `index.html` passou a fornecer apenas o contêiner e um template acessível; o JavaScript preenche imagem, texto alternativo, legenda, etiqueta, ícone, título, descrição e dimensões.
- O cadastro é carregado antes de `comum.js`, preservando o lightbox existente para os cards gerados dinamicamente.
- Incluído um aviso alternativo para visitantes com JavaScript desativado.

### Validação

- `node --check eventos/eventos.js`, `node --check script.js` e `node --check comum.js` passaram.
- `git diff --check` passou; os avisos de conversão LF/CRLF permanecem esperados neste ambiente.
- Os dois registros atuais foram renderizados a partir do cadastro e os caminhos das imagens foram conferidos.

## 25. Atualização — remoção das etiquetas dos cards de Eventos

Data: 29 de setembro de 2026

- Removidas as etiquetas “Em destaque” e “Projeto em destaque” dos cards.
- O cadastro de novos eventos ficou mais simples: agora exige apenas imagem, texto alternativo, legenda, título, descrição e dimensões.
- O template e o CSS foram ajustados para manter somente título e descrição abaixo da foto.

## 26. Atualização — simplificação do cabeçalho de Eventos

Data: 29 de setembro de 2026

- Removido o texto “Vida escolar” do cabeçalho da seção.
- A seção agora apresenta diretamente o título “Eventos”, sua descrição e os cards.

## 27. Atualização — centralização do título de Eventos

Data: 29 de setembro de 2026

- O título “Eventos” foi centralizado no cabeçalho da seção.
- O alinhamento e a estrutura dos cards foram mantidos.

## 28. Atualização — centralização da descrição de Eventos

Data: 29 de setembro de 2026

- O texto descritivo abaixo do título “Eventos” também foi centralizado.
- Os cards continuam com o mesmo alinhamento e estrutura responsiva.

## 30. Atualização — prévia e página completa da Galeria

Data: 29 de setembro de 2026

### O que foi feito

- Adicionada uma prévia da Galeria na Home, logo depois de Eventos e antes de Sobre nós.
- Criada a página completa `galeria/galeria.html`, acessível pelo botão “Ver galeria completa”.
- Criado o cadastro único `galeria/galeria.js`, que alimenta a prévia da Home e a galeria completa.
- As imagens usam versões menores para a grade, versões maiores no lightbox, `srcset`, `sizes`, textos alternativos e legendas.
- A página completa recebeu metadados, navegação própria, layout responsivo e inclusão no `sitemap.xml`.

### Validação

- Os caminhos das quatro imagens do cadastro foram conferidos.
- A galeria carrega seu cadastro antes de `comum.js`, mantendo o lightbox para os cards gerados.

## 29. Atualização — textos provisórios dos cards de Eventos

Data: 29 de setembro de 2026

- Os títulos e as descrições visíveis dos cards foram substituídos por textos provisórios em Lorem ipsum.
- Os textos alternativos das imagens foram preservados para manter a acessibilidade.

## 31. Atualização — auditoria geral de acessibilidade, SEO e responsividade

Data: 30 de setembro de 2026

### O que foi feito

- Corrigidos os metadados `og:url` ausentes em `apoio/apoio.html` e `biblioteca/biblioteca.html`.
- Completados `twitter:title` e `twitter:description` da página `404.html`, que permanece com `noindex`.
- Incluída a Biblioteca no `sitemap.xml` e atualizada a data da Home para refletir as alterações recentes.
- Removidos links sociais mortos com `href="#"`. Onde não havia URL oficial confirmada, o rodapé passou a orientar o visitante a consultar a escola; os links oficiais já existentes foram preservados.
- Ajustado o título da Home para reduzir sua escala de forma fluida em telas estreitas, mantendo `COLÉGIO ESTADUAL` sem corte em 390 px.
- O botão do menu móvel passou a usar um ícone CSS próprio, independente do carregamento do Font Awesome, mantendo `aria-label`, `aria-controls` e `aria-expanded`.

### Validação

- `node --check` passou em `comum.js`, `script.js`, `eventos/eventos.js`, `galeria/galeria.js` e `biblioteca/biblioteca.js`.
- Auditoria estática passou em 21 páginas HTML: um `<h1>` por página, `alt` nas imagens, links/recursos locais válidos e âncoras internas existentes.
- Verificação via Chrome/DevTools Protocol em 390, 768, 1440, 1920 e 3840 px não encontrou overflow horizontal no documento. As imagens de hero de Ensino Técnico e Sobre Nós usam `scale(1.015)` intencionalmente e continuam recortadas pelo próprio hero.
- Menu móvel testado: abre, atualiza `aria-expanded` e fecha com Escape.
- Lightbox testado na Galeria e na Biblioteca: abre, identifica a legenda e fecha corretamente.
- `git diff --check` passou; os avisos de LF/CRLF são os avisos recorrentes deste ambiente.
- A captura headless registrou somente falhas de rede para recursos externos bloqueados pelo ambiente, como fontes/CDN e a previsão meteorológica; a previsão possui tratamento de falha e não gerou exceção de JavaScript.
- A nova execução do Prettier não foi concluída porque a política do PowerShell bloqueou `npx.ps1`; a formatação manual foi mantida no padrão existente.

### Arquivos alterados nesta etapa

- `404.html`, `apoio/apoio.html`, `biblioteca/biblioteca.html`, `index.html`, `sitemap.xml`, `style.css` e `comum.js`.
- `ensino-medio/administracao.html`, `ensino-medio/alimentos.html`, `ensino-medio/desenvolvimento-de-sistemas.html`, `ensino-medio/ensinoregular.html`, `ensino-medio/ensinotecnico.html`, `ensino-medio/exatas.html` e `ensino-medio/humanas.html`.
- `projetos/clube-de-ciencias.html`, `projetos/clube-gabriele.html`, `projetos/clube-marlene.html`, `projetos/robotica.html`, `projetos/rpg.html`, `referencias/referencias.html` e `sobrenos/sobrenos.html`.
- Este checkpoint, para registrar a continuidade.

### Pendências

- Permanecem os textos provisórios em Lorem ipsum dos cards de Eventos e de algumas seções dos clubes, aguardando conteúdo oficial.
- A URL do Facebook já existente foi preservada; outros canais sociais continuam sem ser inventados enquanto a escola não fornecer os endereços oficiais.

## 32. Atualização — acessibilidade, clubes e padronização dos cards de Eventos

Data: 30 de setembro de 2026

### O que foi feito

- Integrado o widget oficial VLibras em `comum.js`, carregado pelas páginas do site. O botão visual com o avatar de Libras é fornecido pelo próprio widget oficial e aparece no padrão de acessibilidade conhecido do gov.br.
- Adicionado bloqueio de seleção de texto em `style.css` como medida de dissuasão contra cópias casuais. Campos editáveis continuam selecionáveis e a seleção é liberada quando o visitante abre o widget VLibras. Esse bloqueio não substitui proteção de conteúdo: capturas de tela, ferramentas de desenvolvedor e outras formas de reprodução continuam possíveis.
- Atualizada `acessibilidade.html` para explicar o widget VLibras e o comportamento da seleção de texto.
- Adicionado no canto superior direito da Home um botão temporário somente com ícone vetorial de formulário, sem texto visível e sem link fictício. O nome e a finalidade permanecem disponíveis por `aria-label`, título e descrição para tecnologias assistivas.
- Atualizados os cards de `projetos/clube-de-ciencias.html`: o card da Gabriele agora exibe “CLUBE FRIENDS SCIENCE” em azul, com “Professora Gabriele” em texto menor; o card da Marlene exibe “CLUBE LITLLE SCIENTISTS”, com “Professora Marlene” em texto menor.
- Atualizados os títulos visíveis, títulos de navegador e metadados de `projetos/clube-gabriele.html` e `projetos/clube-marlene.html`. Nas páginas individuais, o nome da professora aparece pequeno acima do título do clube; a identidade da Gabriele também recebe o nome do clube em azul junto à logo.
- Os cards de Eventos da Home passaram a usar a mesma linguagem dos cards da página da Marlene: imagem com proporção controlada, zoom suave, título colorido, botão “Saiba mais”, painel expansível e sombra compartilhada. A alteração foi feita no template de `index.html`, no cadastro dinâmico `eventos/eventos.js` e em `style.css`.

### Validação

- `node --check comum.js`, `node --check eventos/eventos.js` e `node --check script.js` passaram.
- `git diff --check` passou; os avisos de conversão LF/CRLF permanecem esperados neste ambiente.
- A renderização headless da Home confirmou a presença do botão temporário e dos cards dinâmicos com os painéis “Saiba mais”.
- Os caminhos relativos dos scripts, folhas de estilo e imagens foram conferidos; os únicos falsos positivos da checagem são as URLs absolutas específicas da página 404, já existentes para o deploy do GitHub Pages.
- O widget utiliza a integração oficial documentada pelo VLibras: `https://vlibras.gov.br/app/vlibras-plugin.js`.

### Pendências

- O formulário continua propositalmente sem destino até que sejam definidos o serviço, as perguntas e o endereço de envio.
- Os títulos e descrições Lorem ipsum dos eventos e de algumas áreas dos clubes continuam provisórios, aguardando conteúdo oficial.

## 33. Atualização — reposicionamento do botão temporário

Data: 30 de setembro de 2026

- O botão temporário de formulário da Home foi ampliado para 62 × 62 px e reposicionado no canto inferior direito.
- Foi mantida uma margem lateral para evitar sobreposição com o botão do VLibras, inclusive em telas menores.
- O ícone também foi ampliado para preservar sua leitura dentro do botão circular.

## 34. Atualização — ajuste horizontal do botão temporário

Data: 30 de setembro de 2026

- O botão foi aproximado da borda direita, mantendo-se acima do VLibras para evitar sobreposição.

## 35. Atualização — ajuste vertical do botão temporário

Data: 30 de setembro de 2026

- O botão foi deslocado mais para baixo, permanecendo próximo ao canto inferior direito e com espaçamento mínimo em relação ao VLibras.

## 36. Atualização — dica visual do botão temporário

Data: 30 de setembro de 2026

- Adicionado um balão de dica acima do botão com o texto “Pesquisa de opinião”.
- A dica aparece ao passar o mouse e também ao focar o botão pelo teclado.

## 37. Atualização — camada superior do botão e da dica

Data: 30 de setembro de 2026

- O botão temporário foi movido para fora do cabeçalho e recebeu `z-index: 1000`.
- O botão e o balão de “Pesquisa de opinião” agora ficam acima das imagens dos cards e das imagens de fundo dos títulos.

## 38. Atualização — ajuste final de posição do botão

Data: 30 de setembro de 2026

- O botão foi movido levemente para a esquerda e para baixo, preservando a margem de segurança em relação ao VLibras.

## 39. Atualização — remoção do texto temporário do botão

Data: 30 de setembro de 2026

- Removida a mensagem “Formulário do site — em breve” do botão e de sua identificação acessível.
- O botão permanece identificado como “Pesquisa de opinião”, com o balão visual correspondente.

## 40. Fechamento consolidado — alterações prontas para publicação

Data: 30 de setembro de 2026

### Resumo da etapa

- Integrado o widget oficial VLibras em todas as páginas por meio de `comum.js`.
- Criado bloqueio de seleção de texto como medida de dissuasão contra cópia casual, com exceção de campos editáveis e liberação ao abrir o VLibras.
- Atualizada `acessibilidade.html` com a descrição dos recursos de Libras e da proteção de conteúdo.
- Adicionado na Home o botão circular de pesquisa de opinião, somente com ícone, balão “Pesquisa de opinião”, identificação acessível e posicionamento responsivo acima das imagens e dos fundos visuais.
- Atualizados os nomes dos clubes: `CLUBE FRIENDS SCIENCE` para Gabriele e `CLUBE LITLLE SCIENTISTS` para Marlene, nos cards, títulos das páginas e identificação da logo da Gabriele.
- Padronizados os cards de Eventos da Home com o estilo dos cards da página da professora Marlene, incluindo painel expansível “Saiba mais”.
- Mantidos no checkpoint os registros anteriores de SEO, responsividade, galeria, eventos, logos e auditoria geral.

### Arquivos diretamente envolvidos nesta etapa

- `index.html`
- `comum.js`
- `style.css`
- `paginas.css`
- `projetos/projetos.css`
- `projetos/clube-de-ciencias.html`
- `projetos/clube-gabriele.html`
- `projetos/clube-marlene.html`
- `eventos/eventos.js`
- `acessibilidade.html`
- `privacidade.html`
- `referencias/referencias.html`
- `404.html`
- `CHECKPOINT-CONTINUIDADE.md`

### Validação final

- `node --check comum.js`, `node --check eventos/eventos.js` e `node --check script.js` passaram.
- `git diff --check` passou; os avisos de LF/CRLF são esperados neste ambiente.
- As 21 páginas HTML incluem `comum.js` para receber o widget VLibras e o comportamento compartilhado.
- Não restaram referências aos seletores antigos do carrossel de Eventos.

### Texto sugerido para o GitHub

Atualização do site com integração ao VLibras, proteção contra seleção de texto, novos títulos dos clubes, cards de eventos padronizados e botão flutuante de pesquisa de opinião.

## 41. Atualização — humanização dos textos institucionais

Data: 1º de outubro de 2026

### O que foi feito

- Reescritos os textos institucionais e promocionais da Home, Apoio, Biblioteca,
  Ensino, Projetos e Sobre Nós para reduzir slogans genéricos, abstrações e
  estruturas repetitivas.
- Priorizadas frases mais diretas, referências ao cotidiano escolar e
  informações concretas já presentes no projeto, sem inventar horários, eventos,
  atividades ou dados da instituição.
- Atualizados os títulos e descrições do cadastro da Galeria em
  `galeria/galeria.js`.
- Mantidos exatamente como estavam todos os trechos com `Lorem ipsum` dos
  eventos e dos clubes de Gabriele e Marlene, conforme solicitado.

### Arquivos alterados nesta etapa

- `index.html`, `galeria/galeria.js`, `apoio/apoio.html` e
  `biblioteca/biblioteca.html`.
- `ensino-medio/administracao.html`, `ensino-medio/alimentos.html`,
  `ensino-medio/desenvolvimento-de-sistemas.html`,
  `ensino-medio/ensinoregular.html`, `ensino-medio/ensinotecnico.html`,
  `ensino-medio/exatas.html` e `ensino-medio/humanas.html`.
- `projetos/clube-de-ciencias.html`, `projetos/clube-gabriele.html`,
  `projetos/clube-marlene.html`, `projetos/robotica.html`, `projetos/rpg.html` e
  `sobrenos/sobrenos.html`.
- Este checkpoint, para registrar a continuidade.

### Validação

- `node --check` passou em `eventos/eventos.js`, `galeria/galeria.js`,
  `comum.js` e `script.js`.
- `git diff --check` passou; os avisos de conversão LF/CRLF continuam esperados
  neste ambiente.

- O cadastro `eventos/eventos.js` não foi alterado e os trechos com `Lorem ipsum`
  continuam presentes nos eventos e nos clubes.

## 42. Atualização — compactação responsiva da seção de Eventos

Data: 1º de outubro de 2026

### O que foi feito

- Reduzidos os paddings, espaçamentos, títulos, imagens e textos dos cards da
  seção de Eventos na Home.
- Em telas desktop e tablet, a grade mantém duas colunas com cards mais baixos.
- Em telas de até 600 px, os cards passam para um formato horizontal, com a
  imagem ao lado do conteúdo, reduzindo a altura total da seção.
- Ajustados os tamanhos do botão, do painel expansível e da imagem da logo para
  preservar a leitura em telas estreitas.

### Arquivos alterados nesta etapa

- `style.css`.
- Este checkpoint, para registrar a continuidade.

### Validação

- `git diff --check` passou; os avisos de conversão LF/CRLF continuam esperados
  neste ambiente.
- As regras foram conferidas nos pontos de quebra base, tablet e celular:
  desktop, até 800 px e até 600 px.

## 43. Atualização — Galeria somente com fotos e novos registros

Data: 1º de outubro de 2026

### O que foi feito

- Removidos os títulos e as descrições visíveis dos cards da prévia da Home e
  da página completa da Galeria; os cards agora mostram somente as fotos.
- Mantido o lightbox para ampliar as imagens, com textos alternativos e
  identificações das fotografias preservados para acessibilidade.
- O botão “Ver galeria completa” recebeu fundo escuro, hover laranja e
  `box-shadow`, seguindo o padrão visual dos demais botões do site.
- Ampliado o cadastro de `galeria/galeria.js` com registros da Biblioteca,
  Robótica, RPG e Clube de Ciências.
- A prévia da Home passou a mostrar seis fotos; a página completa mostra todo o
  cadastro disponível.

### Arquivos alterados nesta etapa

- `index.html`, `galeria/galeria.html`, `galeria/galeria.js` e `style.css`.
- Este checkpoint, para registrar a continuidade.

### Validação

- `node --check galeria/galeria.js` passou.
- Os 19 caminhos de imagem usados pelo cadastro foram conferidos e estão
  válidos.
- `git diff --check` passou; os avisos de conversão LF/CRLF continuam esperados
  neste ambiente.

## 44. Atualização — inclusão das fotos do Ensino Técnico na Galeria

Data: 1º de outubro de 2026

### O que foi feito

- Adicionadas ao cadastro da Galeria as fotos do laboratório de informática,
  digitação, estudantes usando computadores e teclado do Ensino Técnico.
- A prévia da Home passou a mostrar oito fotos, incluindo os novos registros
  dos computadores; a página completa continua mostrando todo o cadastro.
- Foram usadas as versões menores para a grade e as versões maiores no
  lightbox, mantendo os textos alternativos correspondentes.

### Arquivos alterados nesta etapa

- `galeria/galeria.js`.
- Este checkpoint, para registrar a continuidade.

### Validação

- `node --check galeria/galeria.js` passou.
- Os 27 caminhos únicos de imagem usados no cadastro foram conferidos e estão
  válidos.
- `git diff --check` passou; os avisos de conversão LF/CRLF continuam esperados
  neste ambiente.

## 45. Atualizacao — varredura completa das pastas de imagens

Data: 1 de outubro de 2026

### O que foi feito

- Vasculhadas as pastas de Biblioteca, Ensino Medio, projetos, Robotica,
  RPG, Clube de Ciencias, projeto Marlene, Sobre nos, Home e Eventos.
- Adicionadas novas fotos de patios, fachadas, biblioteca, salas de aula,
  laboratorio de informatica, Robotica, RPG e horta escolar.
- Incluidas as fotos horizontais e uma foto vertical de garrafas PET, com
  tratamento visual proprio para a imagem vertical.
- Mantidas apenas uma entrada por foto; arquivos de resolucao maior continuam
  sendo usados no lightbox quando disponiveis.
- A pagina completa da Galeria agora possui 38 registros. A previa da Home
  continua limitada aos primeiros oito para preservar a composicao da secao.

### Arquivos alterados nesta etapa

- `galeria/galeria.js`, `style.css`.
- Este checkpoint, para registrar a continuidade.

### Validacao

- `node --check galeria/galeria.js` passou.
- Os 68 caminhos unicos de imagem usados pelo cadastro foram conferidos e
  todos existem nas pastas do site.

## 46. Atualizacao — cards de Projetos, Pesquisa de opiniao e remocao da previsao

Data: 2 de outubro de 2026

### O que foi feito

- Os cards de Projetos na Home agora usam laranja no icone durante o hover,
  alinhados ao comportamento do card do Clube de Ciencias.
- O botao flutuante de Pesquisa de opiniao agora abre o formulario informado
  pelo usuario em uma nova aba. O endereco foi removido deste historico em
  7 de novembro de 2026, depois do encerramento da pesquisa.
- Removidos da Home o painel de previsao do tempo, o codigo de consulta da API
  meteorologica e todos os estilos responsivos relacionados.
- Removidas as referencias restantes a previsao do tempo da Politica de
  Privacidade e da pagina de Referencias.

### Arquivos alterados nesta etapa

- `index.html`, `script.js`, `style.css`, `privacidade.html` e
  `referencias/referencias.html`.
- Este checkpoint, para registrar a continuidade.

### Validacao

- `node --check script.js` passou.
- A busca por `weather`, `forecast`, `previsao do tempo`, `open-meteo` e
  `data-weather` nao encontrou referencias fora deste checkpoint.
- `git diff --check` passou; os avisos de conversao LF/CRLF continuam esperados
  neste ambiente.

## 47. Atualizacao — cards de Eventos seguindo o padrao da Galeria

Data: 5 de outubro de 2026

### O que foi feito

- Os cards da secao Eventos na Home passaram a usar o mesmo tipo visual dos
  cards da Galeria: cards com a fotografia ocupando toda a area, sem titulo,
  descricao ou painel expansivel.
- As imagens dos Eventos continuam usando o lightbox compartilhado. Ao abrir
  uma foto, o visitante pode navegar pelas imagens com as setas laterais, pelo
  teclado ou pelo contador do lightbox, como na pagina completa da Galeria.
- Mantido o tratamento especial da logo do Clube de Ciencias para que ela
  apareca inteira dentro do card.
- As imagens da pre-visao da Galeria na Home deixaram de ser clicaveis e nao
  abrem mais o lightbox. A pagina completa `galeria/galeria.html` continua com
  os cards clicaveis e a navegacao entre todas as fotos.

### Arquivos alterados nesta etapa

- `index.html`.
- `eventos/eventos.js`.
- `galeria/galeria.js`.
- `style.css`.
- Este checkpoint, para registrar a continuidade.

### Validacao

- A navegacao do lightbox continua compartilhada entre os cards de Eventos e
  os cards da pagina completa da Galeria.
- A pre-visao da Home remove o elemento de link antes de inserir cada imagem,
  portanto nao deixa href, foco de teclado ou gatilho de lightbox.
- `node --check eventos/eventos.js` passou.
- `node --check galeria/galeria.js` passou.
- `git diff --check` passou; os avisos de conversao LF/CRLF continuam esperados
  neste ambiente.

## TAREFA: pagina de Eventos + vitrine na Home

Data de inicio: 5 de outubro de 2026

### Objetivo

Criar `eventos/eventos.html` seguindo o padrao das paginas internas e converter
a secao `#eventos` da Home em uma vitrine visual que encaminha para a pagina
completa. `eventos/eventos.js` permanece como fonte unica dos dados. Preservar
as identidades visuais e as regras de
acessibilidade/performance informadas pelo usuario.

### Checklist de execucao

- [x] 1. Registrar a tarefa no checkpoint antes de alterar codigo. (feito antes das mudancas no codigo)
- [x] 2. Revisar e ajustar o cadastro unico: imagem, alt, width, height obrigatorios; titulo, descricao, data ISO, categoria, local e objectPosition opcionais.
- [x] 3. Criar pagina, CSS e JS de Eventos; incluir hero, breadcrumb, grade responsiva, recursos condicionais e lightbox via `comum.js`.
- [x] 4. Construir a vitrine assimetrica da Home com 1 a 4 eventos, links para a pagina, foco/hover acessiveis e reducao de movimento.
- [x] 5. Integrar link de Eventos nos headers/footers, estado ativo, sitemap e metadados completos.
- [x] 6. Validar scripts, whitespace, caminhos locais, breakpoints 390/768/1440/1920/3840 e ausencia de overflow horizontal.
- [x] 7. Fechar este registro com arquivos, validacoes e pendencias.

### Estado ao iniciar

- Worktree ja tinha alteracoes do usuario em `CHECKPOINT-CONTINUIDADE.md`,
  `eventos/eventos.js`, `galeria/galeria.js`, `index.html` e `style.css`.
- A Home usa cards de eventos somente com fotos e lightbox. A pre-visualizacao
  da galeria na Home nao e clicavel; a pagina completa da Galeria preserva o
  lightbox compartilhado.
- Nenhuma implementacao da nova pagina de Eventos foi iniciada ainda.
- Leitura do checkpoint concluida; `index.html`, `eventos/eventos.js`,
  `galeria/galeria.html`, `galeria/galeria.js`, `comum.js`, `script.js` e as
  regras pertinentes de `style.css` foram inspecionados.
- Os eventos atuais nao possuem data, categoria ou local; esses controles devem
  permanecer ocultos ate que dados reais sejam cadastrados.
- Etapa 2 concluida: o cadastro agora documenta os campos obrigatorios e
  opcionais e mantem variante de logo e
  objectPosition opcionais. `eventos/eventos.js` expoe a lista para a pagina e
  suporta prefixo de caminhos, vitrine da Home e cards da pagina completa.
- A implementacao da pagina dedicada e da vitrine foi concluida; a auditoria
  final esta registrada abaixo.

### Progresso intermediario — etapas 3 a 5

- Criados `eventos/eventos.html`, `eventos/eventos.css` e
  `eventos/eventos-page.js`. A pagina usa o cadastro de `eventos.js`, exibe
  busca somente quando ha titulos, filtros por categoria/ano somente quando
  esses dados existem, e separa eventos futuros/passados apenas com datas.
- A pagina usa o lightbox de `comum.js`, cards responsivos, breadcrumb,
  metadados sociais/canonical, um H1 e navegacao/rodape com estado atual.
- A Home agora tem vitrine assimetrica de ate quatro registros, imagem
  destacada, overlay, seta, estados hover/foco, CTA para a pagina completa e
  ajuste para movimento reduzido via regra global existente.
- Link para a pagina de Eventos inserido nos headers e footers das paginas
  existentes; links atuais da Galeria foram ajustados para a pagina nova.
- `sitemap.xml` inclui a nova rota e a data da Home foi atualizada.
- Arquivos tocados ate aqui: `eventos/eventos.html`, `eventos/eventos.css`,
  `eventos/eventos-page.js`, `eventos/eventos.js`, `index.html`, `style.css`,
  `sitemap.xml`, os demais HTML existentes com navegacao/rodape e este
  checkpoint. A auditoria, a correcao do achado e a validacao visual foram
  concluidas.

### Fechamento da tarefa — auditoria e validacao

- Corrigida a incompatibilidade entre o cadastro de Eventos e o template dos
  cards: `eventos/eventos.js` agora usa `.events-page-image-link` e
  `.events-page-image img`, permitindo a montagem correta da pagina dedicada.
- `node --check eventos/eventos.js` e `node --check eventos/eventos-page.js`
  passaram.
- O Prettier 3.6.2 confirmou a formatacao de `eventos/eventos.js`,
  `eventos/eventos-page.js`, `eventos/eventos.css` e `eventos/eventos.html`.
- `git diff --check` passou; os avisos de LF/CRLF sao esperados neste ambiente.
- A auditoria de `href` e `src` locais em todas as paginas HTML passou. As
  URLs absolutas especificas do deploy no `404.html` foram normalizadas para
  a verificacao local.
- A validacao headless passou nos breakpoints 390, 768, 1440, 1920 e 3840 px,
  sem overflow horizontal. A pagina dedicada exibiu dois cards e um H1,
  carregou as imagens, manteve busca/filtros condicionais e confirmou o
  lightbox com navegacao por seta e teclado. A Home exibiu os dois cards da
  vitrine, todos encaminhando para `eventos/eventos.html`.

### Estado final

- A tarefa da pagina dedicada de Eventos e da vitrine da Home esta concluida.
- Nao ha pendencias tecnicas conhecidas. Os campos de data, categoria e local
  continuam ocultos enquanto nao houver dados reais no cadastro.

## Atualizacao — titulos alinhados à Home

Data: 5 de outubro de 2026

- O primeiro evento usa o mesmo titulo exibido na Home: `Espaco do Clube de Ciencias`.
- O segundo evento usa o mesmo titulo exibido na Home: `Logo do Clube de Ciencias`.

## Atualizacao — cards orientados às artes dos eventos

Data: 5 de outubro de 2026

- A grade da pagina de Eventos passou a usar duas colunas em telas maiores,
  deixando os cards e as imagens mais amplos.
- As descricoes Lorem ipsum foram removidas do cadastro e da exibicao dos
  cards; a arte passa a ser o elemento principal para explicar cada evento.
- Os cards exibem somente um titulo curto, menor e com menos destaque visual.
- Os rotulos da vitrine de Eventos na Home tambem foram reduzidos para nao
  competir com as imagens.

## Atualizacao — headers de Eventos e Galeria

Data: 5 de outubro de 2026

- Removida a navegacao interna dos headers de `eventos/eventos.html` e
  `galeria/galeria.html`.
- Mantido somente o botao `Voltar para a pagina inicial`, ao lado da logo.
- Os titulos `Eventos` e `Galeria` agora usam o laranja institucional.
- O botao recebeu tratamento responsivo para continuar cabendo ao lado da
  logo em telas pequenas.

## Atualizacao — reorganizacao da Home e experiencias de visita

Data: 6 de outubro de 2026

- A sequencia principal da Home agora segue Sobre, Eventos, Agenda, Ensino,
  Projetos, Apoio, Biblioteca, Galeria e Contato.
- Eventos foi incluido como item direto do header da Home e recebeu a mesma
  navegacao sequencial no header da pagina dedicada.
- A antiga secao separada do Tour 360 foi substituida por um seletor no bloco
  de visita ao lado de Contato, com as opcoes Mapa, 360 graus e Por dentro.
  A opcao Por dentro usa um iframe panoramico do Google Maps fornecido pelo
  usuario, alem de manter um link para a Galeria do site.
- Foi adicionado um botao flutuante de seta para cima, disponivel em todas as
  paginas que carregam comum.js, com suporte a movimento reduzido.
- O hero inicial da Home passou a ocupar pelo menos toda a altura visivel em
  telas pequenas, medias e grandes (100svh).

## Atualizacao — disciplinas organizadas por turma

Data: 6 de outubro de 2026

- As paginas de Desenvolvimento de Sistemas, Administracao, Exatas e Humanas
  agora exibem as disciplinas separadas por ano e turma, permitindo que cada
  serie tenha uma grade diferente.
- A pagina de Alimentos passou a exibir a turma `2º ALI 2` com as oito
  disciplinas informadas, mantendo explicita a ausencia de disciplinas
  tecnicas identificadas na folha recebida.
- Cada bloco informa a turma e a quantidade de disciplinas, e os cartoes foram
  mantidos responsivos para telas menores.
- Arquivos principais alterados: `paginas.css` e as cinco paginas HTML dentro
  de `ensino-medio`.

## Atualizacao — simplificacao das paginas de cursos

Data: 6 de outubro de 2026

- Removido o bloco de orientacoes `Como saber mais`/`Antes de decidir seu
  caminho` de todas as paginas de cursos.
- O titulo de Desenvolvimento de Sistemas recebeu ajuste responsivo para
  permanecer em uma unica linha, reduzindo a fonte quando necessario.

## Atualizacao — botao de opiniao reposicionado

Data: 6 de outubro de 2026

- O botao flutuante da Pesquisa de opiniao foi movido para o canto inferior
  direito, em formato compacto, inspirado no posicionamento do VLibras.
- A seta de voltar ao topo permanece abaixo dele, no mesmo lado, sem
  sobreposicao, e o botao de opiniao continua levando ao formulario externo.

## Atualizacao — alinhamento com o botao VLibras

Data: 6 de outubro de 2026

- O botao de opiniao passou a ter formato quadrado com bordas levemente
  arredondadas.
- Depois que o VLibras carrega, a posicao do botao de opiniao e calculada para
  ficar logo abaixo do botao do VLibras e acompanhar redimensionamentos da tela.
- O balão informativo continua aparecendo do lado esquerdo do botao.

## Atualizacao — projetos do Clube Little Scientists

Data: 6 de outubro de 2026

- A pagina da professora Marlene agora apresenta quatro projetos em
  desenvolvimento com descricoes completas: minifoguetes e reflorestamento,
  Jardim das Sensacoes, Horta Escolar e Compostagem, e Estufa e Cisterna.
- A proposta registra que o clube existe desde 2023 e informa esse dado nas
  informacoes rapidas.
- Foi criado um atalho `Projetos` no header da pagina, com rolagem ajustada,
  e a grafia do nome `Little Scientists` foi corrigida no conteudo e nos
  metadados.

## Atualizacao — identificacao das imagens da pagina da Marlene

Data: 6 de outubro de 2026

- A imagem da horta em pneus foi identificada como `Jardim das Sensacoes`.
- O canteiro de cultivo foi identificado como `Horta Escolar e Compostagem`.
- A estrutura de observacao foi identificada como `Casa das Abelhas`.
- A imagem da estufa foi mantida como `Estufa`, com a descricao ligada ao
  apoio as pesquisas e a producao de mudas.

## Atualizacao — textos nos cards de imagens da Marlene

Data: 6 de outubro de 2026

- As descricoes completas foram colocadas nos respectivos cards de imagens da
  galeria: Jardim das Sensacoes, Horta Escolar e Compostagem, Casa das Abelhas
  e Estufa.
- O card de cada registro agora apresenta a imagem e o texto correspondente
  dentro da opcao `Saiba mais`.

## Atualizacao — conteudo reunido nos cards dos projetos da Marlene

Data: 6 de outubro de 2026

- Os cards de texto duplicados da parte superior foram removidos.
- A galeria passou a concentrar a imagem, o titulo e as informacoes de cada
  projeto ou estrutura correspondente.
- O registro visual dos minifoguetes foi adicionado com sua descricao completa,
  para que nenhum dos projetos em desenvolvimento fique sem informacao.

## Atualizacao — avisos de informacoes em atualizacao em RPG e Robotica

Data: 6 de outubro de 2026

- Os blocos finais das paginas de RPG e Robotica agora indicam que novas
  informacoes serao publicadas assim que forem confirmadas pela equipe do
  colegio.
- Foram mantidos os conteudos ja existentes, sem inventar horarios,
  responsaveis ou resultados ainda nao informados.

## Atualizacao — retornos contextuais da navegacao

Data: 7 de outubro de 2026

- Os botoes Home, logos e marcas de retorno das paginas internas agora levam
  para a secao correspondente da Home: Sobre, Eventos, Ensino, Projetos,
  Apoio, Biblioteca e Galeria.
- Os retornos entre paginas relacionadas tambem preservam o contexto: Clubes
  retorna para `clube-de-ciencias.html#clubes`, cursos tecnicos para
  `ensinotecnico.html#cursos` e areas do Ensino Regular para
  `ensinoregular.html#areas`.
- O breadcrumb de Eventos foi alinhado ao mesmo destino `#eventos`.
- A validacao estatica confirmou que os links principais restantes sem ancora
  pertencem as paginas institucionais que retornam legitimamente ao inicio da
  Home ou ao topo da propria pagina.

## Atualizacao — headers simplificados de Eventos e Galeria

Data: 7 de outubro de 2026

- Os headers de `eventos/eventos.html` e `galeria/galeria.html` agora exibem
  somente a marca e o botao de retorno contextual.
- O retorno de Eventos aponta para `../index.html#eventos`; o retorno da
  Galeria aponta para `../index.html#galeria`.
- A navegacao completa e o menu Explorar foram removidos do header de Eventos,
  mantendo o mesmo padrao visual ja usado na Galeria.

## Atualizacao — retorno pelo historico em Eventos e Galeria

Data: 7 de outubro de 2026

- Os botoes dos dois headers agora exibem `Voltar ao início`.
- Ao clicar, o navegador retorna pela sessao anterior (`history.back()`),
  preservando a pagina e a posicao em que o usuario estava.
- Os links `#eventos` e `#galeria` permanecem como fallback para acesso direto.

## Atualizacao — aba Entrada na localizacao

Data: 7 de outubro de 2026

- A aba de localizacao da Home agora possui a opcao `Entrada` entre `360°` e
  `Por dentro`.
- A nova aba usa o iframe panoramico do Google Maps fornecido para a entrada
  da escola e foi integrada ao mesmo sistema de abas e navegacao por teclado.

## Atualizacao — imagens do Apoio

Data: 7 de outubro de 2026

- As seis fotos adicionadas em `apoio/imgs-apoio` foram preservadas e receberam
  versoes redimensionadas para 600 px e 1600 px, com nomes descritivos.
- A pagina `apoio/apoio.html` recebeu seis cards de imagens distribuidos pela
  introducao, pilares, estrategias e secao `Registros`, com textos
  alternativos, legendas, `srcset` responsivo e ampliacao pelo lightbox
  compartilhado do site.
- O link `Registros` foi incluido no header da pagina Apoio.

## Atualizacao — imagens do Apoio distribuidas pelo conteudo

Data: 7 de outubro de 2026

- As fotos deixaram de ficar concentradas em uma unica grade.
- Uma imagem foi colocada na introducao, duas na secao `Como funciona`, uma
  em `Estrategias` e duas permaneceram em `Registros`.
- O lightbox e os tamanhos responsivos foram mantidos em todos os cards.

## Atualizacao — imagens alinhadas ao conteudo e capa do Apoio

Data: 7 de outubro de 2026

- A foto de alfabetizacao passou a ser a capa visual do hero do Apoio.
- A introducao usa a foto dos cartoes; `Como funciona` usa as fotos de letras
  e acompanhamento; `Estrategias` usa a explicacao de matematica; e
  `Registros` usa o material concreto de matematica.
- Cada foto ficou associada ao trecho que melhor explica seu uso, com legenda,
  texto alternativo e ampliacao preservados.

## Atualizacao — compactacao adicional de Sobre Nos

Data: 7 de outubro de 2026

- Reduzidos os espacos verticais da introducao, historia, iniciativas,
  galeria, perfil e encerramento da pagina `sobrenos/sobrenos.html`.
- Ajustados os espacos especificos para celular e telas grandes, evitando que
  a versao 2K/4K crie blocos excessivamente altos.
- Mantidas as ancoras, a leitura dos textos, a responsividade e a hierarquia
  visual da pagina.

## Atualizacao — imagem principal de Sobre Nos reduzida

Data: 7 de outubro de 2026

- A imagem principal da introducao foi reduzida para ocupar menos espaco no
  desktop e no celular, mantendo seu alinhamento e a legenda sobreposta.

## Atualizacao — breadcrumb removido de Eventos

Data: 7 de outubro de 2026

- Removido o bloco `Início / Eventos` da pagina `eventos/eventos.html` para
  deixar o conteudo mais direto depois do header.

## Atualizacao — padronizacao das imagens do Apoio

Data: 7 de outubro de 2026

- As imagens de conteudo receberam versoes recortadas no mesmo formato 3:2,
  com arquivos de 600 x 400 e 1600 x 1067.
- Os cards agora usam a mesma altura visual no desktop e no celular, mantendo
  o recorte central e evitando blocos com tamanhos diferentes.
- A capa permanece em formato panoramico para preencher o hero.

## Atualizacao — espacos da pagina Apoio ajustados

Data: 7 de outubro de 2026

- Reduzidos os espacos verticais entre introducao, pilares, estrategias,
  registros e chamada final.
- Diminuida a distancia entre as colunas de conteudo para evitar areas vazias
  excessivas em telas largas.
- A imagem final passou a ocupar uma largura maior e os ajustes de 1600 px e
  4K foram compactados para manter a pagina mais continua.

## Atualizacao — centralizacao de Registros do Apoio

Data: 7 de outubro de 2026

- O titulo, a identificacao da secao e os elementos do bloco `Registros do
  Apoio` foram centralizados.
- O texto descritivo permanece justificado.
- A imagem abaixo do texto passou a ocupar uma coluna única e ficou centralizada
  junto com o restante da seção.

## Atualizacao — espaco visual em Apoio a aprendizagem

Data: 7 de outubro de 2026

- O titulo da introducao foi alinhado verticalmente ao conteudo e a imagem da
  coluna ao lado, reduzindo o espaco vazio percebido nessa parte da pagina.

## Atualizacao — imagem de Registros centralizada

Data: 7 de outubro de 2026

- A imagem de `Registros do Apoio` foi centralizada abaixo do titulo, mantendo
  a largura menor de 640 px.

## Atualizacao — capa do Apoio simplificada

Data: 7 de outubro de 2026

- Removidos da capa o texto `Reforco e acolhimento`, a frase descritiva e o
  botao de chamada.
- A capa agora apresenta somente a imagem e o titulo `Apoio`.

## Atualizacao — auditoria geral de navegacao e responsividade

Data: 7 de outubro de 2026

- A auditoria das paginas HTML confirmou um `h1` por pagina, IDs sem
  duplicacao, imagens com `alt`, links locais e ancoras existentes.
- Os arquivos JavaScript passaram no `node --check`.
- A responsividade foi revisada nos estilos globais e especificos; os maiores
  respiros da pagina Apoio foram reduzidos e as imagens foram padronizadas.
- Foram removidas versoes antigas nao utilizadas das imagens derivadas do
  Apoio; os seis arquivos originais foram preservados.

## Atualizacao — Eventos, zoom de imagens e Atendimento Educacional Especializado

Data: 19 de outubro de 2026

- Na vitrine de Eventos da Home, a imagem de um evento agora ocupa o card sem
  faixas laterais vazias; o card unico permanece centralizado e com largura
  limitada para nao crescer excessivamente.
- O lightbox de imagens oferece niveis de zoom de 100% a 300%, em passos de
  25%. Os controles foram movidos para fora da imagem para nao encobrir o post.
- A imagem ampliada usa uma area rolavel propria, com barra de rolagem
  horizontal visivel abaixo dela; legenda e controles ficam fora dessa area.
- Os textos sobrepostos nas imagens da Home e as etiquetas visuais de categoria
  nos cards de Eventos foram ocultados de forma global. O campo `categoria`
  permanece nos dados e continua disponivel para os filtros; a regra vale para
  todos os eventos, nao apenas para o passeio dos terceiros.
- A pagina `apoio/apoio.html` agora se apresenta como Atendimento Educacional
  Especializado (AEE), substitui “aluno” por “estudante” e descreve o servico
  na Sala de Recursos Multifuncionais, complementar ou suplementar a
  escolarizacao e sem substituir a classe comum.
- Foi incluida uma explicacao da diferenca entre AEE e apoios educacionais,
  alem de uma secao com links oficiais para a Constituicao, LDB, Convencao
  sobre os Direitos das Pessoas com Deficiencia, Resolucao CNE/CEB nº 4/2009,
  Lei Brasileira de Inclusao e Decretos nº 12.686/2025 e nº 12.773/2025.
- O resumo e o link para o AEE na Home (`index.html`) foram atualizados. O
  identificador interno `#apoio` foi mantido para preservar os links existentes.
- Arquivos principais: `apoio/apoio.html`, `apoio/apoio.css`, `index.html`,
  `comum.js`, `style.css`, `eventos/eventos.js` e `eventos/eventos.css`.
- `git diff --check` passou nas alteracoes desta atualizacao; os avisos de
  conversao LF/CRLF sao do ambiente e nao indicam erros de espacos.

## Atualizacao — revisao geral, acessibilidade, referencias e creditos

Data: 19 de outubro de 2026

- Revisadas as 22 paginas HTML. Todas agora oferecem o link `Pular para o
  conteudo`, com destino de foco no `<main>`.
- Removido o bloqueio global de selecao de texto e o comportamento que so
  liberava a selecao depois de abrir o VLibras. O texto do site pode ser
  selecionado normalmente.
- Ajustadas as cores principais laranja e verde para melhorar o contraste de
  texto claro em botoes e elementos de destaque.
- A pagina `acessibilidade.html` explica que a traducao do VLibras e automatica
  e pode ter limitacoes de contexto. `privacidade.html` passou a informar o
  tratamento descrito no aviso de privacidade do servico.
- `referencias/referencias.html` recebeu fontes oficiais de acessibilidade,
  Educacao Inclusiva e AEE, incluindo a Resolucao CNE/CEB nº 4/2009, a Lei
  Brasileira de Inclusao e os Decretos nº 12.686/2025 e nº 12.773/2025.
- Todos os 22 rodapes usam o titulo `Os Autores`. A lista de creditos inclui
  `Felipe Nolasco Tromer`, seguido de Lorenzo Risardi Soares e Rafael Mira de
  Carvalho. O bloco tambem foi incluido no rodape da Galeria.
- Na secao de autoria das imagens em Referencias, a identificacao permanece
  generalizada como `Os autores`, conforme a solicitacao anterior.
- A validacao confirmou o padrao nos 22 rodapes, sem ocorrencias de `Criacao
  do site` ou creditos incompletos. `git diff --check` nao indicou erros de
  espacos; o Git apenas avisou sobre a conversao LF/CRLF ja configurada no
  ambiente.
- O dominio canonico e o sitemap continuam apontando para GitHub Pages; nao
  foi encontrado o dominio da Vercel no repositorio para atualiza-los com
  seguranca.

## Atualizacao — botao da Pesquisa de opiniao ocultado e restaurado

Data: 20 de outubro de 2026

- O botao flutuante da Pesquisa de opiniao foi ocultado temporariamente e
  reativado no mesmo dia, a pedido do usuario.
- HTML, link do formulario, estilos e logica de alinhamento com o VLibras
  foram preservados. A regra temporaria `display: none` foi removida de
  `.home-feedback-button` em `style.css`, restaurando o posicionamento
  responsivo original.

## Atualizacao — remocao de foto da galeria

Data: 20 de outubro de 2026

- Removida do cadastro `galeria/galeria.js` a foto do laboratorio de
  informatica que aparecia como terceiro card na primeira fileira da Home.
  Como o cadastro e compartilhado, ela tambem deixou de aparecer na pagina
  completa da Galeria.
- As demais ocorrencias da mesma imagem em `ensino-medio/ensinotecnico.html`
  e nos metadados sociais de `ensino-medio/alimentos.html` foram substituidas
  pela foto existente do teclado (`img-teclado-ensinotec`).
- Os arquivos de imagem originais foram preservados; nao ha mais referencia
  esperada a `img-computadores-ensinotec` no codigo do site.
- Ajuste posterior: a pedido do usuario, o card `Alimentos` na pagina de
  Ensino Tecnico ficou sem imagem. A imagem do teclado permanece na introducao
  do Ensino Tecnico e nos metadados sociais de Alimentos.
- Atualizacao posterior: a pedido do usuario, a imagem do teclado foi
  recolocada no card `Alimentos` de Ensino Tecnico.

## Atualizacao — bloqueio global de copia de texto

Data: 20 de outubro de 2026

- A pedido do usuario, a selecao e copia de texto foram bloqueadas nas paginas
  do site por meio das regras globais de `user-select` em `style.css` e dos
  bloqueios de eventos/atalhos em `comum.js`.
- As referencias versionadas de CSS e JavaScript foram atualizadas para
  `20261020-feedback-restored` para renovar o cache das paginas.
- Esta instrucao substitui a decisao registrada na revisao de acessibilidade
  de 19 de outubro, que havia liberado a selecao de texto.

## Atualizacao — organizacao para manutencao, rodapes e suporte offline

Data: 30 de outubro de 2026

### Organizacao e dados editaveis

- O projeto permanece um site estatico com HTML, CSS e JavaScript. Nao foi
  introduzido framework, build, pacote npm ou dependencia nova.
- Os dados de eventos foram separados da rotina de exibicao: `dados/eventos.js`
  guarda os registros e categorias; `eventos/eventos.js` e
  `eventos/eventos-page.js` cuidam da exibicao e dos recursos da pagina.
  O cadastro existente foi preservado.
- As 37 fotos compartilhadas entre a Home e a Galeria foram movidas para
  `dados/galeria.js`; `galeria/galeria.js` passou a ser a rotina que monta a
  interface. Para adicionar foto, duplicar um registro e atualizar `preview`,
  `image`, `alt`, `caption`, `width` e `height`.
- A configuracao do calendario esta em `dados/calendario.js`; `calendario.js`
  aplica ano, arquivo PDF, link oficial e identificacao da norma na Home e em
  Referencias. A ordem dos scripts nas paginas foi ajustada para carregar os
  dados antes das rotinas que os exibem.
- A secao chamada “Agenda escolar” na Home continua mostrando o PDF anual; o
  projeto nao tem uma agenda independente para provas, reunioes ou atividades
  semanais. Eventos em destaque continuam no cadastro de `dados/eventos.js`.
- O calendario efetivamente incluido e o PDF escolar de 2026 em
  `pdfs-do-site/calendario-escolar2026.pdf`. Na consulta de 30/10/2026, a pagina
  da SEED listava 2026 como calendario mais recente. A Instrucao Normativa
  005/2026 trata de criterios para 2027, mas nao fornece por si so o calendario
  aprovado deste Colegio. Nao foram inventadas datas de 2027. A troca deve
  aguardar e usar o PDF aprovado para a escola, atualizando `year`, `pdfFile`,
  `officialUrl` e `officialNote` em `dados/calendario.js`.
  Fontes consultadas: https://www.educacao.pr.gov.br/Pagina/Calendario-Escolar
  e https://www.documentador.pr.gov.br/documentador/pub.do?action=d&emPg=true&uuid=%40gtf-escriba-seed%40d983f0e2-af6e-45f6-bb9d-0031c7cc8e07.
- Textos de avisos, contatos, cursos, professores, turmas, disciplinas,
  horarios, documentos, links institucionais e informacoes especificas de cada
  pagina continuam no HTML correspondente; nao ha um cadastro central desses
  conteudos. O procedimento esta descrito em `GUIA_DE_MANUTENCAO.md`.
- Foram acrescentados comentarios didaticos em `comum.js`, `script.js`,
  `eventos/eventos-page.js` e nos arquivos de dados, indicando finalidade,
  campos editaveis e relacao entre os cadastros e a interface.

### Guia e verificacao local

- Criado `GUIA_DE_MANUTENCAO.md` na raiz com visao geral, passos para eventos,
  calendario e galeria, atualizacao de textos e links, imagens, verificacao,
  publicacao, problemas comuns, limitacoes e cuidados.
- Criado `ferramentas/validar-site.js`, sem bibliotecas extras. Ele confere
  referencias locais HTML/CSS, ancoras, imagens e PDFs usados nos cadastros,
  formato dos dados e presença dos elementos de rodape nas paginas normais.
- No projeto atual, o calendario anual continua sendo um PDF e nao ha sistema
  proprio de formulario. Pesquisa de opiniao usa Google Forms; mapa e Tour 360
  usam iframes do Google; VLibras, fontes e icones dependem de servicos externos.
  Esses pontos estao descritos no guia junto dos links sociais e dos documentos.
- O remoto Git aponta para GitHub e sitemap/robots apontam para GitHub Pages.
  Nao foi encontrada configuracao de build ou workflow de publicacao. A branch
  e a pasta efetivamente configuradas devem ser confirmadas em Settings > Pages
  antes da publicacao por uma nova pessoa.
- `sitemap.xml` teve seus `lastmod` atualizados para 2026-10-30. Nenhuma pagina
  nova foi incluida no sitemap quando nao deveria ser indexada.

### Rodapes e informacoes temporais

- Todos os 22 rodapes das paginas existentes receberam uma coluna separada
  para a instrutora `Naelly Pereira Brito`, mantendo a coluna dos autores.
- O texto institucional da coluna do Colegio foi uniformizado com o texto
  aprovado a partir da Home: “Ensino Fundamental, Médio e EJA; Curitiba –
  Paraná”. O alinhamento do paragrafo no rodape evita espacos esticados e o
  layout de colunas tem regras responsivas para telas menores.
- O ano de copyright usa `data-current-year` e e preenchido por `comum.js`,
  para nao exigir edicao anual em cada pagina.
- A versao de cache dos arquivos comuns foi atualizada para incluir as novas
  rotinas; estilos globais e especificos dos rodapes permanecem nos CSS
  existentes.

### Pagina de falha de conexao

- Criado `offline.html`, com mensagem de falta de conexao, botao “Tentar
  novamente” e link para a Home. O arquivo tem CSS proprio e nao depende de
  fontes, imagens ou bibliotecas externas.
- Criado `service-worker.js`. `comum.js` registra o service worker nas paginas
  do site. Ele guarda as paginas de reserva, os estilos necessarios e a logo.
  Quando a navegacao falha por erro de rede, devolve `offline.html`; quando o
  servidor responde 404, devolve `404.html` preservando o status HTTP 404.
- A tela offline so pode ser armazenada depois de uma visita com internet em
  HTTPS (GitHub Pages) ou localhost. O recurso nao baixa nem disponibiliza o
  site inteiro sem conexao. Se as paginas de reserva, CSS ou logo mudarem,
  aumentar a versao do cache `OFFLINE_CACHE` em `service-worker.js` para renovar
  as copias nos navegadores.
- A pagina offline fica fora do sitemap e nao usa o rodape normal por ser uma
  tela de reserva independente.

### Validacoes realizadas e estado ao concluir

- `node ferramentas/validar-site.js`: aprovado; 23 paginas HTML, 1 evento, 37
  fotos e PDF do calendario de 2026 conferidos, sem referencias locais ausentes.
- `node --check` foi executado nos 16 arquivos JavaScript: nenhum erro de
  sintaxe. `git diff --check` tambem passou.
- Teste de navegador em ambiente local: Home, Eventos, Galeria e Referencias
  foram abertas; o cadastro de 1 evento, as 37 imagens da Galeria e o endereco/
  nota do calendario foram observados. Eventos e Home foram conferidos em
  larguras de 390, 768, 1440, 1920 e 3840 px; busca, estado sem resultados e
  abertura/fechamento do lightbox foram exercitados.
- O service worker foi testado no navegador com a rede simulada como offline:
  uma navegacao para uma URL nao armazenada exibiu “Você está sem conexão”.
  A inscricao e o cache temporarios usados no teste local foram removidos.
- A responsividade nao foi inspecionada visualmente em todas as 23 paginas.
  A configuracao remota do GitHub Pages tambem nao foi consultada; validar a
  branch de publicacao permanece uma tarefa antes de publicar.

### Arquivos criados ou modificados nesta etapa

- Criados: `GUIA_DE_MANUTENCAO.md`, `calendario.js`, `dados/eventos.js`,
  `dados/galeria.js`, `dados/calendario.js`, `ferramentas/validar-site.js`,
  `offline.html` e `service-worker.js`.
- Modificados: as 22 paginas HTML existentes, `comum.js`, `script.js`,
  `eventos/eventos.js`, `eventos/eventos-page.js`, `galeria/galeria.js`, estilos
  globais e especificos do rodape, `sitemap.xml` e este checkpoint. Foram
  preservados conteudos, imagens, links e funcionalidades previamente
  existentes, incluindo a pesquisa de opiniao restaurada e o bloqueio de copia
  solicitado em 20/10/2026.
- Nao foi realizada publicacao remota. Antes de atualizar o calendario, obter
  o PDF escolar oficial de 2027; antes de publicar, confirmar Settings > Pages,
  executar o validador e revisar no navegador as paginas alteradas.

## Atualizacao complementar — identidade visual offline e correcao da pagina 404

Data: 30 de outubro de 2026

- `offline.html` foi aproximada da identidade visual do site: fundo creme,
  verde e laranja institucionais, faixa superior colorida, tipografia e
  hierarquia semelhantes as paginas do Colegio. A logo oficial foi incluida.
  A pagina continua independente de fontes e bibliotecas externas.
- A versao do cache foi elevada para `euzebio-offline-v5`. A instalacao do
  service worker agora guarda tambem `404.html`, `paginas.css`, `style.css` e
  `imgs-home-index/logo-escola.png`, necessarios para montar a pagina 404 com
  seu estilo e logo mesmo quando o servidor nao entregar seu arquivo especial.
- O tratamento do evento `fetch` agora reconhece navegacoes cuja resposta HTTP
  seja 404 e troca o corpo pela pagina 404 personalizada, preservando o status
  404. Falhas de rede continuam exibindo a pagina offline. Respostas normais
  do site seguem sendo exibidas como antes.
- O carregamento de `comum.js` na 404 passou a usar caminho absoluto sob
  a raiz detectada do site para funcionar na raiz do Vercel e na subpasta
  `/SITEDOEUZEBIO/` do GitHub Pages, inclusive em uma rota aninhada inexistente.
- A raiz publica e detectada nas duas paginas de reserva. Assim, estilos, logo,
  links internos e `comum.js` da 404 usam `/` no Vercel e `/SITEDOEUZEBIO/` no
  GitHub Pages; o cache foi elevado para v4 para distribuir essa alteracao.
- A 404 personalizada precisa de um servidor HTTP que aceite e devolva a
  pagina de erro, ou do service worker previamente instalado. Abrir o HTML
  localmente com `file://` nao aciona resposta 404 do servidor; o GitHub Pages
  usa o `404.html` na raiz configurada para publicacao.
- Testado tambem o modo de hospedagem na raiz `/`, igual ao Vercel: URL
  inexistente devolveu a pagina personalizada com status 404, CSS, logo,
  `comum.js` e link para a Home resolvidos no dominio raiz. Com a rede desligada,
  a pagina offline e a logo tambem foram exibidas e o link da Home apontou para
  `/`. O cache usado nesse teste foi removido.

## Atualizacao — redesign da pagina offline e diagnostico do endereco Vercel

Data: 30 de outubro de 2026

- A pedido do usuario, `offline.html` foi redesenhada para ficar mais proxima
  da identidade do Colegio. Agora tem uma composicao de dois paineis em telas
  largas, com a logo branca sobre fundo verde-escuro; a mensagem fica sobre
  superficie creme e usa verde e laranja nos destaques e botoes. Em telas
  estreitas, os paineis ficam empilhados e os botoes ocupam a largura disponivel.
- Diagnostico da logo que parecia ausente: o PNG tem o desenho branco com fundo
  transparente; na versao anterior ele ficava sobre um cartao claro e se
  confundia com o fundo. A logo agora fica sobre o painel verde-escuro, onde
  contrasta e foi confirmada visivel no navegador local.
- O CSS continua embutido na propria pagina para que a tela de reserva nao
  dependa de estilos externos. A logo continua sendo servida do cache local e
  o caminho e ajustado para a raiz do Vercel ou `/SITEDOEUZEBIO/` no GitHub Pages.
- A versao do cache do service worker foi elevada para `euzebio-offline-v6`
  para distribuir o novo layout nos navegadores que ja visitaram o site.
- Revisao visual local em viewport estreito confirmou logo carregada, painel
  responsivo e botoes empilhados sem transbordamento horizontal. O teste
  automatizado do projeto passou: 23 paginas HTML, 1 evento, 37 fotos,
  calendario 2026, 16 arquivos JavaScript sem erro de sintaxe e
  `git diff --check` aprovado.
- A captura enviada pelo usuario mostrou o endereco digitado como
  `sitedoeuzebio.vercel.ap`, sem o `p` final de `.app`, e a mensagem
  `DNS_PROBE_FINISHED_NXDOMAIN`. Esse e um erro de resolucao DNS antes de
  chegar ao Vercel; o endereco correto informado anteriormente e
  `https://sitedoeuzebio.vercel.app/`. Portanto, aquela captura nao testou nem
  a Home publicada nem a pagina 404.
- Teste local em servidor com base `/SITEDOEUZEBIO/`: uma URL inexistente
  exibiu `Página não encontrada`, carregou a logo, aplicou o fundo/estilos da
  classe `.error-hero` e preservou status HTTP 404. Com o servidor parado e a
  rede simulada como offline, uma navegacao exibiu `Você está sem conexão` e a
  logo tambem carregou do cache. Os arquivos temporarios e a inscricao/cache
  local do teste foram removidos.

## Atualizacao — identidade laranja e redesenho da pagina 404

Data: 30 de outubro de 2026

- A pedido do usuario, a tela offline passou a usar somente tons de laranja
  como cor de destaque, mantendo tons neutros para o fundo e os textos. Foram
  removidos os detalhes verdes. A logo foi ampliada: ate 360 px em telas largas
  e 250 px em telas estreitas.
- A pagina `404.html` foi redesenhada para acompanhar a tela offline: cartao
  responsivo com painel laranja escuro, logo maior do Colegio, identificacao
  404 e texto/acao sobre superficie clara. O cabecalho, os links de navegacao e
  o rodape institucional foram mantidos.
- O estilo da 404 fica em `paginas.css`, com nova referencia de cache
  `20261030-orange-errors`. O service worker passou a armazenar essa versao do
  CSS e teve o cache elevado para `euzebio-offline-v7`.
- Teste local direto via `file://` em viewport estreito: ambas as logos
  carregaram (largura natural de 666 px), 404 e offline nao tiveram
  transbordamento horizontal; a 404 empilhou os paineis para a tela estreita.

## Atualizacao — caminho da logo ao abrir a pagina offline como arquivo local

Data: 30 de outubro de 2026

- A nova captura mostrou o icone de imagem quebrada no painel da pagina offline.
  O teste com a URL `file:///.../offline.html` confirmou a causa: o detector de
  raiz usava `/` para o protocolo `file:`, fazendo a imagem apontar para
  `file:///C:/imgs-home-index/logo-escola.png` em vez da pasta do projeto.
- `offline.html` e `404.html` agora detectam `file:` e calculam a raiz a partir
  da propria pasta do arquivo. Em HTTPS, continuam usando a raiz `/` do Vercel
  ou a subpasta `/SITEDOEUZEBIO/` do GitHub Pages. Os links de retorno tambem
  apontam para `index.html` na previa local por arquivo.
  - O cache do service worker foi elevado para `euzebio-offline-v7` para guardar
  as paginas de reserva atualizadas depois da publicacao.
- Reabertura de `offline.html` como `file://` confirmou que a logo agora usa
  `file:///.../SITEDOEUZEBIO/imgs-home-index/logo-escola.png` e carrega com
  largura natural de 666 px. A previa direta de `404.html` tambem carrega as
  duas logos locais e o CSS; esse teste serve para visualizar os arquivos, nao
  para testar o roteamento HTTP 404.

## Atualizacao — regra de registro continuo

Data: 7 de novembro de 2026

- O checkpoint foi consultado como base para a continuidade do trabalho.
- Foi adicionada no início deste checkpoint uma regra essencial para qualquer
  pessoa ou IA que continue o projeto: registrar decisões, alterações, arquivos
  afetados, verificações e pendências enquanto o trabalho avança, sem deixar
  para documentar tudo apenas no encerramento da sessão.
- Para esta sessão, toda atividade realizada no projeto deve ser registrada
  neste arquivo conforme for concluída.

## Atualização — identificação da orientadora nos rodapés

Data: 7 de novembro de 2026

- Nos rodapés das 22 páginas HTML, o título `Instrutora` foi substituído por
  `Orientadora` e o nome passou a ser exibido como `Professora Naelly Pereira
  Brito`. A palavra por extenso foi escolhida por ser mais formal e clara do
  que a abreviação `Profª`.
- A busca nos arquivos HTML confirmou 22 blocos com o novo título e não
  encontrou ocorrências restantes de `Instrutora`.

## Atualização — nome da seção do calendário na Home

Data: 7 de novembro de 2026

- O item do header que apontava para a seção `#agenda` agora aparece como
  `Calendário`, e o título da seção foi atualizado para `Consulte o calendário
  escolar.`. O identificador interno `#agenda` foi mantido para preservar o
  destino dos links existentes.
- O guia de manutenção agora chama a seção de `Calendário escolar` e descreve
  o recurso como calendário anual oficial em PDF.

## Atualização — encerramento da Pesquisa de opinião

Data: 7 de novembro de 2026

- A pedido do usuário, removidos da Home o botão flutuante, o link externo para
  o Google Forms e sua descrição acessível. Também foram removidos os estilos
  próprios do botão, os ajustes de posição do botão junto ao VLibras e os
  recuos específicos do botão de voltar ao topo.
- O carregamento do VLibras foi mantido sem a lógica de posicionamento da
  pesquisa. O guia de manutenção deixou de apresentar o formulário encerrado
  como recurso ativo.
- Busca nos arquivos do site confirmou que não restam o endereço do formulário,
  o nome da pesquisa ou seletores/código de posicionamento ligados ao botão.

## Trabalho em andamento — Friends of Science e galeria da Home

Data: 7 de novembro de 2026

- Iniciada a revisão solicitada para a página de Friends of Science, a galeria
  da Home e a divulgação do telefone oficial da escola.
- Inventariadas 21 fotografias na pasta `projetos/imgs-projetos/imgs-clubedeciencias/imgs-Friends of Science-gabriele`; as imagens serão associadas aos projetos somente após inspeção visual individual e comparação com as descrições existentes.
- A Home já contém o telefone como link no rodapé, porém sem o número visível por extenso; a apresentação será aprimorada no contexto de contato solicitado.
- Antes de editar, verificar se existe perfil oficial do grupo e identificar as duas fotos da última fileira da galeria principal.
- O usuário confirmou os perfis oficiais da escola (`@euzebiodamota`), Friends of Science (`@friends_of_science`) e Little Scientists (`@_littlescientists_`) e corrigiu o nome do clube para `Friends of Science`.
- A inspeção visual individual das 21 imagens encontrou grupos claros para os quatro projetos descritos na página: carrinho solar, sabão de óleo usado, giz reciclado e robô biohíbrido. Uma foto do giz está duplicada; as imagens do foguete de garrafa e da impressão 3D não correspondem de forma segura a nenhuma das quatro descrições atuais e não serão atribuídas a esses projetos.
- Atualizados a página Friends of Science e a página de apresentação dos clubes com o nome oficial. A galeria da Friends of Science agora segue o formato de cards de “Projetos e registros”, com descrição e fotos complementares por projeto; a estrutura responsiva existente será reutilizada.
- Incluídos links para os perfis oficiais da escola e dos dois clubes. A Home passou a exibir `(41) 3276-4234` como link `tel:+554132764234` com a chamada `Ligar para a escola`.
- A prévia da galeria da Home foi ampliada de oito para nove fotos; a nona fotografia é o painel de apresentação do projeto escolar de RPG, completando a terceira coluna da última fileira.
- Pendente: conferir se os caminhos das imagens resolvem, validar os links e revisar os novos cards em telas menores.

## Continuidade — auditoria da implementação

Data: 7 de novembro de 2026

- Confirmada a pasta de trabalho `C:\Users\rafae\OneDrive\Desktop\SITEDOEUZEBIO` e lidos o checkpoint e o guia de manutenção antes de editar o site.
- `git status --short` mostra um worktree com diversas alterações preexistentes, incluindo arquivos removidos da pasta `imgs-marlene`; essas mudanças serão preservadas.
- A leitura inicial identificou que ainda é necessário revisar nomes e links dos clubes, a página de Gabriele e a galeria compartilhada. A página de apresentação dos clubes contém a grafia `LITLLE SCIENTISTS`, que será conferida e corrigida como parte da padronização solicitada.
- Em andamento: investigar os caminhos inválidos do cadastro da Galeria, validar as alterações recentes e revisar a renderização responsiva. Registrar os resultados aqui após cada etapa.
- Primeira execução real de `node ferramentas/validar-site.js`: foram encontrados 48 referências quebradas, todas apontando para os arquivos removidos de `imgs-marlene` (24 em `dados/galeria.js` e as demais nas páginas dos clubes). O inventário confirmou que os arquivos correspondentes estão na pasta adicionada `imgs-Little Scientists-marlene`; a correção planejada é atualizar os caminhos para essa pasta, preservando as remoções já feitas.
- A auditoria também encontrou a grafia incorreta `LITLLE SCIENTISTS` em um card de `clube-de-ciencias.html`. O telefone e os três links de Instagram já estão presentes com os endereços fornecidos; a apresentação responsiva ainda será revisada.
- Correção aplicada: os caminhos de `dados/galeria.js`, `clube-marlene.html` e `clube-de-ciencias.html` agora apontam para a pasta existente `imgs-Little Scientists-marlene` (codificada como `%20` nos endereços HTML). Isso preserva os arquivos removidos e corrige as referências quebradas tanto na Galeria quanto nas duas páginas dos clubes. Também foi corrigida a grafia `LITLLE` para `LITTLE`.
- Nova execução de `node ferramentas/validar-site.js`: aprovada, com 23 páginas HTML, 1 evento, 37 fotos na Galeria e calendário 2026; não há caminhos locais quebrados. `node --check dados/galeria.js` e `node --check galeria/galeria.js` também passaram.
- Etapa seguinte registrada: tentativa de revisão visual da Home e dos clubes em desktop e celular com navegador isolado; o resultado e a limitação constam abaixo.
- Auditoria funcional dos dados: `dados/galeria.js` contém 37 fotos; a nona prévia é `img-rpg-mesa600x399.webp`, com arquivo de prévia e imagem ampliada existentes. O cadastro da Home usa os nove primeiros itens. O CSS mantém três colunas acima de 800 px e uma coluna até 800 px, evitando recorte ou transbordamento em telas estreitas.
- Conferidos nos arquivos os três endereços oficiais: Instagram da escola `https://www.instagram.com/euzebiodamota/`, Friends of Science `https://www.instagram.com/friends_of_science/` e Little Scientists `https://www.instagram.com/_littlescientists_/`. O telefone visível `(41) 3276-4234` usa `tel:+554132764234` e inclui o texto `Ligar para a escola`.
- A revisão visual por navegador não foi concluída. Chrome e Edge foram iniciados headless com perfis temporários isolados, mas ambos encerraram antes de produzir capturas por falha do processo gráfico (`GPU process isn't usable`); portanto, não há confirmação visual das páginas. A validação estática dos caminhos, links e regras CSS foi concluída.
- Verificações finais: `node ferramentas/validar-site.js` aprovado sem erros; `node --check dados/galeria.js` e `node --check galeria/galeria.js` aprovados; `git diff --check` sem erros de whitespace (somente avisos de conversão LF/CRLF nos arquivos já modificados).
- Arquivos modificados nesta continuação: `CHECKPOINT-CONTINUIDADE.md`, `dados/galeria.js`, `projetos/clube-de-ciencias.html` e `projetos/clube-marlene.html`. As demais mudanças que já estavam no worktree foram preservadas.
- Pendente: abrir as três páginas em navegador com renderização gráfica funcional para conferir visualmente desktop e celular.

## Ajuste dos rótulos dos contatos da Home

Data: 7 de novembro de 2026

- A pedido do usuário, o link do Instagram da escola agora exibe somente `Instagram`, com a mesma tipografia dos demais links do painel.
- O link telefônico agora exibe somente `(41) 3276-4234`, também com a tipografia padrão de `Facebook`; o link continua como `tel:+554132764234`. O texto visível `Ligar para a escola` e os estilos exclusivos que davam tamanho diferente ao número foram removidos. O `aria-label` identifica o telefone da escola para leitores de tela.
- Arquivos alterados nesta etapa: `index.html`, `style.css` e este checkpoint. Leitura final do trecho confirmou os rótulos visíveis, o destino do perfil e o `tel:` corretos; não executei testes automatizados para esta alteração pontual.

## Ajuste visual das imagens dos projetos e do contato por e-mail

Data: 7 de novembro de 2026

- A pedido do usuário, removidas de `projetos/clube-gabriele.html` todas as imagens complementares dentro de “Saiba mais”. Os quatro cards mantêm uma imagem principal acima e a descrição dentro da expansão, seguindo a apresentação do Little Scientists.
- Removidas de `paginas.css` as regras que eram exclusivas das imagens complementares. O texto introdutório da seção foi atualizado para descrever a estrutura atual dos cards.
- A pedido do usuário, a Home agora mostra diretamente `ctaeuzebiomota@seed.pr.gov.br` na área Contato, mantendo o link `mailto:` e a tipografia padrão dos itens junto ao telefone.
- Arquivos alterados nesta continuação: `projetos/clube-gabriele.html`, `paginas.css`, `index.html` e este checkpoint. Conferência do trecho confirmou uma imagem principal por projeto, descrições mantidas, ausência do seletor das imagens complementares e endereço visível com `mailto:`. Não executei testes automatizados.

## Em andamento — áreas de Instagram e de descoberta cruzada dos clubes

Data: 7 de novembro de 2026

- Solicitação atual: apresentar, nas páginas de Friends of Science e Little Scientists, duas áreas distintas com títulos próprios: uma chamada para seguir o Instagram do clube e outra para conhecer o clube irmão.
- As páginas usam atualmente um bloco único com os dois botões juntos. A implementação vai padronizar os títulos, o layout e os rótulos dos botões nas duas páginas, mantendo identidade azul e os links oficiais.
- Implementação concluída nas duas páginas: cada uma agora tem dois cards lado a lado em telas largas e empilhados em telas estreitas. O primeiro tem título e botão `Siga [nome do clube] no Instagram`; o segundo tem título próprio e botão `Conhecer [nome do outro clube]`. Os perfis oficiais e links internos foram preservados.
- Os footers de ambas as páginas agora aplicam `white-space: nowrap` ao nome da orientadora para manter `Professora Naelly Pereira Brito` em uma linha.
- Arquivos alterados: `projetos/clube-gabriele.html`, `projetos/clube-marlene.html`, `paginas.css` e este checkpoint. A inspeção dos trechos confirmou estrutura equivalente, botões com os rótulos pedidos, destinos corretos e nome da orientadora sem quebra configurada. Não executei testes automatizados nem inspeção visual nesta etapa.
- Correção após retorno do usuário de que o nome ainda quebrava: no HTML dos dois footers, os espaços do nome agora são não separáveis (`&nbsp;`); a coluna da orientadora recebe mais largura em desktop e os dois links de `paginas.css` usam a versão `20261107-club-footer-nowrap` para evitar CSS em cache. O `white-space: nowrap` permanece como reforço. Alterados nesta correção: os dois HTMLs dos clubes, `paginas.css` e este checkpoint.

## Em andamento — padronização global dos footers

Data: 7 de novembro de 2026

- O pedido para deixar todos os footers iguais foi entendido como padronizar estrutura, ordem dos blocos, grade e cores em todas as páginas que têm footer, mantendo caminhos relativos válidos e informações institucionais.
- A inspeção encontrou diferenças em Acessibilidade, Privacidade, Galeria e Referências. A página offline não possui footer e continuará sem um.
- Padronização concluída nas 22 páginas que têm footer: todas agora usam a ordem logo, identificação do Colégio, Referências, Redes sociais, autores, orientadora e retorno ao topo. Acessibilidade, Privacidade, Galeria e Referências receberam os blocos ausentes ou foram reorganizadas; a seção Referências de Eventos passou a ter o mesmo título e conjunto de links.
- A grade desktop, os espaçamentos e a tipografia agora são globais em `style.css`; as exceções de layout e cor de footer das páginas legais, Referências, clubes, Apoio, Biblioteca e Clube de Ciências foram removidas. Os nomes da orientadora permanecem em uma linha em todas as páginas. A resposta responsiva continua controlada pelas mesmas regras globais.
- Todos os consumidores de CSS receberam o sufixo de cache `20261107-footer-unified`; o cache do service worker foi elevado para `euzebio-offline-v8`. O guia e as instruções atuais no checkpoint foram alinhados à nova regra, preservando o registro histórico das exceções que existiam antes.
- Inspeção estática dos 22 footers confirmou a presença de `footer-reference`, do bloco “Redes sociais”, do mesmo heading “Referências” e da mesma ordem de blocos. A página offline permanece sem footer. Não executei testes automatizados nem conferência visual nesta etapa.
- Arquivos atualizados incluem as páginas `acessibilidade.html`, `privacidade.html`, `eventos/eventos.html`, `galeria/galeria.html` e `referencias/referencias.html`; a folha global e folhas CSS compartilhadas; consumidores HTML de CSS; `service-worker.js`, `GUIA_DE_MANUTENCAO.md` e este checkpoint. As mudanças preexistentes restantes no worktree foram preservadas.
- Uma primeira extração automatizada juntou rótulos quando o `>` de `</a>` aparecia na linha seguinte; a inspeção confirmou que essa marcação HTML é válida e que os links já estavam separados. Nenhum fechamento de âncora precisou ser alterado.
- Concluída a atualização solicitada durante o trabalho: o endereço `https://www.instagram.com/euzebiodamota/` aparece como link `Instagram` em todos os 22 blocos de redes sociais. A coluna de autores recebeu `white-space: nowrap` e mais largura; o texto `Rafael Mira de Carvalho` permanece como nome único em todas as instâncias, sem alterar sua grafia.
- Auditoria estática final encontrou 22 footers, todos com referências, redes sociais e o Instagram oficial; todos carregam a nova versão dos estilos. Não executei testes automatizados nem visualização de navegador nesta etapa.
- Nova solicitação durante a padronização: manter `Rafael Mira de Carvalho` sem quebra em todos os footers e incluir o Instagram oficial do Colégio em todos os blocos de redes sociais, junto ao Facebook.
- A pedido do usuário, os rótulos `Instagram do clube` e `Conheça o outro clube` nos dois cards finais passaram a usar texto branco para aumentar o contraste com o fundo azul. O seletor comum `.club-connection-card .eyebrow` aplica a cor às duas páginas. Arquivos alterados: `paginas.css` e este checkpoint.

## Concluído — inclusão de fotos Friends of Science na Galeria

Data: 7 de novembro de 2026

- Inventariadas as 21 fotos na pasta `projetos/imgs-projetos/imgs-clubedeciencias/imgs-Friends of Science-gabriele`. Duas imagens (`13.11.23-2.jpeg` e `13.11.23-2 (1).jpeg`) têm o mesmo hash SHA-256; foi cadastrada somente uma delas, totalizando 20 fotos únicas.
- A inspeção visual confirmou registros de giz reciclado, carrinho solar, circuito/robô biohíbrido, sabão de óleo usado, impressão 3D e foguete de garrafa. As fotos de impressão 3D e foguete receberam legendas de atividade geral, sem atribuição a um dos quatro projetos descritos na página.
- Criados 40 JPEGs derivados (prévia e versão ampliada para cada foto única), com prévias limitadas a 600 px no lado maior e versões ampliadas a 1600 px no lado maior. As originais foram mantidas intactas. As dimensões reais da prévia e da imagem ampliada foram registradas; `galeria/galeria.js` agora usa `imageWidth` no segundo candidato do `srcset`, com fallback para os itens anteriores.
- As 20 novas fotos foram acrescentadas ao final de `dados/galeria.js`. A galeria completa passou a ter 57 itens; a prévia da Home continua usando os primeiros nove itens já existentes.
- Verificações concluídas: os 40 caminhos das imagens novas existem; `node --check dados/galeria.js` e `node --check galeria/galeria.js` terminaram sem erros. Não foi executado o validador geral nem feita conferência visual no navegador nesta solicitação.
- Arquivos alterados: `dados/galeria.js`, `galeria/galeria.js`, este checkpoint e os 40 JPEGs derivados em `projetos/imgs-projetos/imgs-clubedeciencias/imgs-Friends of Science-gabriele/`.

## Concluído — preenchimento das fotos nos cards da Galeria

Data: 7 de novembro de 2026

- A pedido do usuário, removida a regra que mantinha as fotos verticais inteiras dentro da moldura horizontal dos cards, com faixas escuras. Agora elas usam o mesmo `object-fit: cover` das demais e preenchem toda a área da imagem do card; isso pode cortar parte das bordas das fotos verticais.
- Atualizadas as referências de cache do CSS na Home e na página da Galeria, além da importação compartilhada, para que a mudança carregue após publicação.
- Arquivos alterados: `style.css`, `index.html`, `galeria/galeria.html`, `paginas.css` e este checkpoint. Não fiz conferência visual no navegador nesta alteração.

## Auditoria final — início e inventário

Data: 9 de novembro de 2026

- Lidos o checkpoint e o guia de manutenção antes de qualquer edição no site.
- O estado inicial do Git era limpo: `main` alinhada com `origin/main`; nenhuma alteração de usuário estava pendente nesta pasta.
- A estrutura contém 23 arquivos HTML: Home, páginas institucionais, cursos, projetos e clubes, Eventos, Galeria, Biblioteca, Referências, Acessibilidade, Privacidade, 404 e Offline.
- O projeto é estático, sem `package.json` ou configuração de build/testes automatizados; o validador disponível é `node ferramentas/validar-site.js`.
- Validação de baseline aprovada: 23 páginas, 1 evento, 57 fotos na Galeria, calendário 2026 e referências locais sem erros.
- `node --check` passou em todos os arquivos `.js` encontrados.
- A abertura do endereço publicado pela ferramenta web retornou erro de acesso; a comparação publicada permanece pendente até uma tentativa com navegador/requisição local.
- Auditoria técnica, visual, de acessibilidade, links externos e recursos interativos em andamento. Nenhuma página do site foi alterada nesta etapa.

### Achado visual e correção em andamento

- Captura do Chrome local em `390 × 844` mostrou o título de duas linhas da Home cortado no lado direito. A origem era o tamanho mínimo de `2.7rem` na regra móvel de `.hero h1`.
- Ajustado o tamanho responsivo do título da Home em `style.css` para `clamp(1.4rem, 6.5vw, 2.1rem)` e atualizado o sufixo de cache do CSS em `index.html`. Captura e medidas no Chrome confirmaram que ambas as linhas cabem em 320, 390 e 480 px.
- Identificado o bloqueio global de seleção/cópia em `style.css` e `comum.js`. O histórico registra que foi solicitado explicitamente; será mantido nesta auditoria, com a limitação de acessibilidade documentada como pendência em vez de removido sem autorização.

### Correções e validações concluídas

- Removida a mensagem “Informações em atualização” dos painéis finais de Robótica e RPG. No lugar, ambos orientam o visitante a consultar a equipe escolar para informações sobre atividades e participação, sem acrescentar dados não confirmados.
- Revisadas visualmente em tela móvel a Home, Eventos, Galeria, Biblioteca, os dois clubes, Desenvolvimento de Sistemas, AEE, 404 e Offline. A Home não corta mais o título e exibe o controle do menu; as páginas preservam seus temas e composições responsivas.
- Verificadas as 23 páginas no Chrome em 390, 768, 1440, 1920 e 3840 px (115 combinações). Não houve overflow horizontal; cada página manteve um `h1`. A checagem estática encontrou IDs únicos, `alt` em todas as imagens e metadados `title`, descrição e canonical nas páginas.
- O menu móvel abriu, atualizou `aria-expanded` e fechou com Escape. As abas de visita trocaram o painel e atualizaram `aria-selected`; os `<details>` de Marlene abriram e fecharam; a busca de Eventos filtrou resultado e estado vazio. Os lightboxes de Galeria, Biblioteca e Eventos abriram com legenda, carregaram a imagem ampliada e fecharam com Escape. A prévia da Home contém nove imagens.
- Conferidos no DOM da Home o rótulo visível `(41) 3276-4234`, o destino `tel:+554132764234` e o item `Calendário` com âncora `#agenda`. Os três perfis de Instagram solicitados estão com os endereços fornecidos no HTML.
- O validador do projeto passou com 23 páginas, 1 evento, 57 fotos cadastradas e calendário 2026. Os 16 arquivos JavaScript passaram em `node --check`; não foram observadas exceções JavaScript no navegador. `git diff --check` passou, restando apenas avisos de conversão LF/CRLF.
- O endereço Vercel não pôde ser aberto pela ferramenta web nem por requisição local; a tentativa de acesso externo também falhou no ambiente. Assim, a versão publicada e a resposta online dos links externos não foram comparadas nesta sessão.

### Pendências identificadas

- Resolvido em 30 de novembro de 2026: os endereços de publicação nas páginas, imagens de compartilhamento, `sitemap.xml` e `robots.txt` foram alinhados ao domínio Vercel informado pelo usuário. O remoto GitHub segue como origem do código.
- O bloqueio global de seleção/cópia continua em funcionamento por decisão anterior registrada no checkpoint. Ele reduz a acessibilidade e impede selecionar trechos de leitura; foi preservado conforme a orientação de não remover uma funcionalidade vigente.
- A comparação com a versão publicada e a verificação online dos perfis sociais não foram possíveis por falta de acesso externo nesta execução. Os destinos locais conferem com as URLs indicadas pelo usuário.

### Arquivos alterados nesta auditoria

- `style.css`: escala responsiva do título principal da Home em celulares.
- `index.html`: versão de cache da folha global para distribuir a correção visual.
- `projetos/robotica.html` e `projetos/rpg.html`: remoção dos avisos de conteúdo em atualização e orientação neutra à equipe escolar.
- `CHECKPOINT-CONTINUIDADE.md`: registro do inventário, achados, correções, validações e pendências desta auditoria.


## Trabalho em andamento — documentos, galerias e conquistas

Data: 11 de novembro de 2026

- Revisto o estado inicial do repositório antes de editar. As alterações pendentes de `CHECKPOINT-CONTINUIDADE.md`, `index.html`, `style.css`, `projetos/robotica.html` e `projetos/rpg.html` foram preservadas.
- Confirmados os PDFs institucionais existentes em `ensino-medio/documentos-ensino/`: `versao_impressao_ppp_2023-2024.pdf` (PPP) e `regimento_versao_homologada_impressao.pdf` (Regimento).
- Implementada uma página de documentos com pré-visualização PDF, abertura em nova aba e download. Os nomes e textos dos dois documentos ficam centralizados em `dados/documentos-ensino.js`.
- A Galeria passou a ter filtros por categoria/projeto. Os 57 registros atuais receberam categoria; nenhum ficou sem grupo. A navegação do lightbox usa imagens da categoria ativa.
- Em andamento: galeria compartilhada para Friends of Science e Little Scientists, navegação isolada por projeto, página de Premiações e Conquistas sem dados fictícios, guia de manutenção e verificação funcional/responsiva.
- Primeira validação estática após a implementação parcial: `node ferramentas/validar-site.js` encontrou 25 páginas HTML, 1 evento, 57 fotos e nenhum caminho local quebrado. `node --check` passou nos scripts novos e modificados. A verificação visual e os testes de interação ainda precisam ser concluídos.

Observacao de manutencao: as instrucoes do guia para trocar os PDFs, categorizar fotos e cadastrar conquistas foram revisadas e corrigidas antes da validacao final.

## Concluído — documentos, galerias e conquistas

Data: 11 de novembro de 2026

### Implementação

- Criada a página `ensino-medio/documentos.html`. Os registros do PPP e do Regimento, incluindo os nomes exatos dos PDFs, ficam centralizados em `dados/documentos-ensino.js`; cada cartão inclui pré-visualização, abertura em nova aba e download. Os dois PDFs válidos ficam em `ensino-medio/documentos-ensino/`.
- A Galeria passou a oferecer o filtro geral e uma categoria pública “Clube de Ciências”; as demais imagens continuam disponíveis em Todas as fotos. As fotos de Friends of Science/Gabriele e Little Scientists/Marlene ficam juntas em Clube de Ciências. Cada um dos 57 registros tem categoria, e a navegação ampliada fica dentro do grupo selecionado.
- Criado `projetos/clubes-galerias.js`, que reutiliza as fotografias do cadastro compartilhado nas páginas Friends of Science e Little Scientists. Os 20 registros do Friends estão distribuídos em seis grupos; os 13 registros do Little Scientists em cinco grupos. Setas, teclado, Escape e clique no fundo mantêm o comportamento do lightbox.
- Criada a página `premiacoes.html` e o cadastro vazio `dados/premiacoes.js`, com campos para nome, ano, categoria, entidade, descrição, imagem e certificado. Não foram adicionadas conquistas fictícias.
- Atualizados os links de navegação, o sitemap e o guia de manutenção. Criados arquivos LEIA-ME nas pastas dos PDFs e dos futuros materiais de premiações. Alteradas as versões de cache das páginas que precisam carregar o CSS/JavaScript atualizado.

### Validação

- `node ferramentas/validar-site.js`: aprovado com 25 páginas, 1 evento, 57 imagens e calendário 2026; nenhum caminho local quebrado. `node --check` aprovado nos arquivos JavaScript usados nesta implementação.
- Conferidos os dois PDFs: nomes, extensões, assinatura `%PDF-` e tamanhos de 9.486.995 bytes e 3.299.437 bytes.
- Navegador testado em 390, 768 e 1440 px nas páginas da Galeria, Documentos, Premiações e nos dois clubes. Não houve rolagem horizontal.
- Testado o filtro Friends of Science · Sabão: exibe 7 imagens. A caixa de ampliação navegou de `1 / 7` para `2 / 7`. Testados grupos separados: 20 imagens do Friends of Science e 13 do Little Scientists, sem navegação cruzada entre projetos.
- Testados teclado (seta direita e Escape) e clique no fundo para fechar a ampliação. A página de Premiações começa com o estado vazio; a página de Documentos mostra dois PDFs, links `target=_blank` e nomes de download correspondentes.
- A coleta de exceções JavaScript não registrou erros nas páginas Home, Galeria, Documentos e Premiações. `git diff --check` não encontrou problemas, apenas os avisos já esperados de conversão LF/CRLF.

### Arquivos

Novos: `ensino-medio/documentos.html`, `ensino-medio/documentos.css`, `ensino-medio/documentos.js`, `dados/documentos-ensino.js`, `projetos/clubes-galerias.js`, `premiacoes.html`, `premiacoes.css`, `premiacoes.js`, `dados/premiacoes.js` e arquivos LEIA-ME nas pastas de documentos e futuras conquistas.

Modificados para a implementação: `index.html`, páginas Ensino Regular/Técnico, `dados/galeria.js`, arquivos HTML/CSS/JS da Galeria, páginas dos dois clubes, `comum.js`, `paginas.css`, `sitemap.xml`, este guia e este checkpoint. As alterações que já estavam pendentes em `style.css`, `projetos/robotica.html` e `projetos/rpg.html` foram preservadas.

### Conteúdo ainda não fornecido

- A página de Premiações está pronta, porém permanece vazia até a escola fornecer conquistas confirmadas, imagens e certificados. Nenhuma premiação, data ou entidade foi inventada.

## Ajuste — acesso aos documentos, calendário e apresentação das conquistas

Data: 11 de novembro de 2026

- Removido o link de Documentos de Ensino do menu Explorar. O botão “Conferir PPP e RE” agora aparece abaixo dos cards de Ensino Médio na Home.
- O calendário oferece “Abrir em nova aba” e “Baixar calendário”. Os dois links são atualizados com o PDF definido em `dados/calendario.js`.
- Premiações usa um registro editorial em linhas, com imagens de apoio compactas e separadores; não reaproveita o formato visual dos cards de Eventos. Os filtros só aparecem quando houver conquistas reais no cadastro.
- Arquivos ajustados: `index.html`, `style.css`, `calendario.js`, `premiacoes.html`, `premiacoes.css`, `GUIA_DE_MANUTENCAO.md` e este checkpoint.
## Ajuste — espaçamento do botão PPP e RE

- Conferido o print enviado em `Downloads`. O botão estava próximo aos cards e distante do hero de Projetos.
- Ajustada a margem superior da chamada e reduzido o preenchimento inferior da seção para centralizar o botão nesse intervalo; em telas de até 620 px, os espaços ficam menores.
- Atualizado o cache do CSS da Home. Arquivos alterados: `style.css`, `index.html` e este checkpoint.
## Ajustes — categorias da Galeria, botão PPP/RE e nome de Premiações

- Reunidas as imagens das pastas dos clubes de Gabriele/Friends of Science e Marlene/Little Scientists na categoria única “Clube de Ciências”. Removidas as categorias menores por projeto; permanecem as categorias gerais de ensino, biblioteca, espaços escolares, robótica e RPG.
- O botão PPP/RE manteve ícone de livro e seta; sua aparência padrão agora é escura e o hover fica laranja.
- O menu e o título da página usam “Premiações da escola”. O dropdown permite quebra de linha para manter o texto dentro do item em telas estreitas.
- Arquivos ajustados: `dados/galeria.js`, `index.html`, `style.css`, `paginas.css`, `premiacoes.html`, `premiacoes.css`, guia e checkpoint.

## Ajuste — navegação do header de Premiações

- O header de `premiacoes.html` exibe a logo da escola à esquerda e somente o botão “Voltar ao início” à direita, usando o estilo compartilhado com o botão de retorno da Galeria.
- Os filtros por ano e os demais controles da página Eventos foram preservados sem alteração.
- Atualizada a versão de cache de `premiacoes.css`.
- Arquivos ajustados: `premiacoes.html`, `premiacoes.css` e este checkpoint.

### Separação da chamada na Home e posição do botão

- Inserido um `<hr class="section-divider">` entre Biblioteca e Premiações na Home.
- O botão de retorno de Premiações segue o estilo da Galeria e aponta diretamente para `index.html#premiacoes`.
- Arquivos ajustados: `premiacoes.html`, `premiacoes.css`, `index.html` e este checkpoint.

## Ajuste — título da página de documentos institucionais

- O título “Documentos de Ensino” (página do PPP e do Regimento Escolar) agora usa o laranja institucional no banner.
- Atualizada a versão de cache de `ensino-medio/documentos.css`.
- Arquivos ajustados: `ensino-medio/documentos.html`, `ensino-medio/documentos.css` e este checkpoint.

## Ajuste — acesso a Premiações pela Home

- Criada na Home uma chamada institucional “Premiações da escola”, com link para `premiacoes.html`.
- A chamada fica imediatamente após a seção da Biblioteca. O item “Premiações da escola” no menu Explorar leva a ela (`#premiacoes`), que oferece o acesso à página; sua posição no menu também segue a ordem da Home, entre Biblioteca e Galeria.
- A chamada usa o tema escuro e laranja já aplicado na Home e se empilha em telas estreitas.
- Atualizada a versão de cache do CSS da Home.
- Arquivos ajustados: `index.html`, `style.css` e este checkpoint.

### Refinamento visual da chamada de Premiações

- Incluído um ícone de troféu em destaque, título com acento laranja e botão com acabamento reforçado.
- Ajustado o layout para telas estreitas, mantendo a chamada e o botão legíveis.
- Atualizada a versão de cache do CSS da Home.
- Arquivos ajustados: `index.html`, `style.css` e este checkpoint.

## Conquista Friends of Science na FECCI 2026

Data: 12 de novembro de 2026

- Implementação feita na pré-estrutura existente de Premiações. Foram lidos o checkpoint, o guia de manutenção, `premiacoes.html`, `premiacoes.css`, `premiacoes.js` e `dados/premiacoes.js`; as alterações pendentes anteriores foram preservadas.
- Consultada a página `projetos/clube-gabriele.html`, que identifica o projeto como “Giz de lousa reciclado a partir do pó de giz” e descreve a reutilização de resíduo de giz para criar novos materiais de escrita. O cartaz fotografado na FECCI confirma o título “Giz Sustentável: Reaproveitamento e reconstituição de sobras de giz de lousa”.
- Visualizadas todas as quatro fotografias novas em `premiacoes/imagens/`: equipe com certificados diante da marca FECCI, segundo retrato vertical da equipe, estudantes com os três tipos de prêmio e equipe junto ao cartaz/estande do projeto. A segunda foto da equipe é semelhante à primeira e será omitida para evitar repetição.
- Marcas: o MacBook foi informado no contexto da conquista; as embalagens visíveis não permitem confirmar com segurança as marcas do celular e do tablet. Não serão atribuídos modelos nem marcas a esses dois itens.
- Preenchido `dados/premiacoes.js` com o resultado confirmado (1º lugar em Cultura Oceânica na FECCI 2026), o nome do grupo, o título registrado no cartaz e a descrição coerente com a página do clube.
- A página usa quatro partes: identificação e colocação; trabalho e link para Friends of Science; prêmios com observação de marca não confirmada para celular e tablet; registros fotográficos da equipe.
- Usadas três fotos sem repetir enquadramentos: estande/cartaz, prêmios e equipe com certificados. Os originais foram mantidos no diretório `premiacoes/imagens/`.
- `premiacoes.html`, `premiacoes.js` e `premiacoes.css` foram adaptados à pré-estrutura já criada. A galeria aproveita o lightbox de `comum.js`; os filtros existentes por ano e categoria permanecem. Os sufixos de cache do CSS e do JavaScript da página foram atualizados.
- A descrição não atribui funcionamento, resultados ou objetivos além do que consta na página do Friends of Science e no cartaz.

### Validações e pendência visual

- `node ferramentas/validar-site.js` passou: 25 páginas, 1 evento, 57 fotos cadastradas e calendário 2026; os links locais e dados cadastrados conferem.
- `node --check premiacoes.js` e `node --check dados/premiacoes.js` passaram.
- Conferidos os caminhos das três imagens usadas na página; todos existem. A navegação local da Home já aponta para `premiacoes.html`, e o botão de retorno leva a `index.html#premiacoes`.
- `git diff --check` passou sem erros de whitespace; o Git exibiu apenas os avisos conhecidos de conversão LF/CRLF em arquivos já alterados no repositório.
- Pendência de verificação: não havia navegador nem ferramenta de captura visual disponível nesta sessão. Portanto, a página não foi renderizada nem conferida visualmente em viewports de celular, tablet e desktop; os breakpoints responsivos foram mantidos no CSS, mas essa conferência deve ser feita quando houver navegador disponível.

Arquivos alterados nesta tarefa: `premiacoes.html`, `premiacoes.css`, `premiacoes.js`, `dados/premiacoes.js` e `CHECKPOINT-CONTINUIDADE.md`. Nenhum arquivo original de imagem foi modificado; os registros não usados foram preservados.

## Ajuste — espaçamento da chamada de Premiações na Home

Data: 12 de novembro de 2026

- Aumentado o espaçamento interno do retângulo da chamada para afastar o ícone de troféu e o botão das bordas, incluindo uma margem mais confortável em telas estreitas.
- Atualizado o sufixo de cache de `style.css` no `index.html`.
- Arquivos alterados: `style.css`, `index.html` e este checkpoint.

## Ajuste — chamada da Home e busca textual de Premiações

Data: 12 de novembro de 2026

- Reforçado o afastamento do conteúdo da chamada da Home: o padding horizontal agora chega a 88 px em telas maiores e 38 px em telas estreitas; aumentada também a folga vertical. Atualizado novamente o sufixo de cache de `style.css` no `index.html`.
- Adicionado campo “Buscar por texto” à página de Premiações. A busca considera ano, grupo, evento, categoria, colocação, projeto, descrição, prêmios, legendas e textos alternativos das imagens; ignora diferenças de maiúsculas e acentos e funciona junto com os filtros de ano/categoria.
- Adicionado estado informativo quando a busca e os filtros não encontram resultados. Atualizados os sufixos de cache do CSS e do JavaScript de Premiações.
- Validação concluída: `node ferramentas/validar-site.js` passou com 25 páginas e referências locais válidas; `node --check premiacoes.js` passou; `git diff --check` não encontrou erros de whitespace (permanecem apenas avisos LF/CRLF já conhecidos). A busca foi conferida estaticamente para combinar texto com ano/categoria e informar quando não há resultados.
- A chamada da Home e os campos da busca não foram renderizados visualmente em navegador nesta sessão; a ferramenta de navegador continua indisponível.

## Ajustes finais — chamada da Home e página de Premiações

Data: 12 de novembro de 2026

- Aumentada novamente a margem interna da chamada da Home: até 112 px nas laterais em telas grandes e 44 px em telas estreitas. O botão móvel respeita a largura disponível. O `index.html` recebeu novo sufixo de cache do CSS.
- Removidas das descrições dos prêmios as notas “Marca não confirmada nas imagens”, mantendo apenas Celular, MacBook e Tablet.
- A foto do projeto agora ocupa toda a largura do card preservando sua proporção original, sem barras vazias e sem distorção.
- Removido o estado que dizia que as conquistas seriam publicadas no futuro. A lista vazia fica sem esse aviso; buscas sem correspondência continuam exibindo apenas a mensagem própria de resultado zero.
- Atualizados os sufixos de cache do CSS e JavaScript de Premiações.
- Validação concluída: validador do site, `node --check` dos scripts e `git diff --check` passaram; os dois avisos removidos não aparecem mais no HTML, CSS, JS ou cadastro.

## Conferência do print e novo recuo da chamada da Home

- Aberta a captura `C:\Users\rafae\Downloads\Captura de tela 2026-11-12 185630.png`: nela o troféu e o botão aparecem junto às bordas do retângulo. O arquivo tem horário 18:56, anterior às alterações locais da Home às 19:39.
- Reforçado o padding horizontal no CSS local para `clamp(80px, 8vw, 112px)` e, em até 620 px, `44px`. Atualizada a URL do CSS no `index.html` para `style.css?v=20261112-home-awards-safe-inset`.
- O site publicado não foi alterado nem publicado; as alterações estão no diretório local do projeto.
- Revisada a cascata do componente: não há posicionamento absoluto, largura total ou margens negativas no banner. O padding horizontal foi colocado diretamente no seletor de maior especificidade `.home-page .home-awards.section`, que define o layout final do componente, em `clamp(32px, 3vw, 40px)` no desktop e `clamp(24px, 7vw, 36px)` até 620 px. O cache agora usa `style.css?v=20261112-home-awards-balanced-padding`.
- Para evitar que o texto da grade móvel force a largura, `.home-awards-copy` recebeu `min-width: 0` e, até 800 px, o container passa a ter largura limitada a `min(600px, calc(100vw - 36px))`. A URL do CSS foi atualizada para `style.css?v=20261112-home-awards-final`.
- Captura local headless em desktop (1440 × 900), com o banner isolado para inspeção, confirmou aproximadamente 41 px em cada extremidade: borda esquerda do card em x≈130, ícone em x≈171, botão terminando em x≈1269 e borda direita em x≈1310. A estrutura mantém a ordem e o alinhamento vertical.
- Validação final: `node ferramentas/validar-site.js`, `node --check premiacoes.js`, `node --check dados/premiacoes.js` e `git diff --check` aprovados. Não houve publicação.

## Página de Premiações como apresentação institucional

Data: 12 de novembro de 2026

- O título principal da página recebeu a cor laranja institucional.
- Removidos somente da página de Premiações o campo de busca textual, os filtros por ano/categoria, a contagem e a mensagem de nenhum resultado. A página Eventos não foi alterada.
- A introdução foi ampliada para explicar o objetivo da página, o conteúdo de cada registro e apresentar a conquista do Friends of Science na FECCI 2026.
- Removidas do JavaScript e do CSS de Premiações a lógica e as regras de filtragem sem uso; atualizados os sufixos de cache dos arquivos da página.
- Renderização local em Chrome headless (1440 × 1000) conferiu o título principal em laranja.
- `node ferramentas/validar-site.js`, `node --check premiacoes.js`, `node --check dados/premiacoes.js` e `git diff --check` passaram. A busca confirmou ausência de pesquisa/filtros em Premiações e preservação dos controles de Eventos.

## Fotos da FECCI na Galeria e categorias públicas

Data: 12 de novembro de 2026

- Conferidas visualmente as quatro fotografias novas em `premiacoes/imagens`: grupo com certificados no painel da FECCI, retrato vertical da equipe, equipe com os três prêmios e integrantes junto ao pôster do trabalho de giz.
- Conferido que `dados/galeria.js` categoriza os registros de acordo com o caminho e que a Galeria completa cria seus filtros a partir de `SiteGallery.categories`. O catálogo tem fotos de espaços escolares, ensino, biblioteca, Clube de Ciências, Robótica e RPG.
- As quatro fotos foram adicionadas ao catálogo compartilhado `dados/galeria.js`, classificadas em “Clube de Ciências”: equipe com certificados, retrato da equipe, prêmios recebidos e estande/pôster do trabalho.
- Os mesmos quatro registros receberam o agrupamento opcional `friends-fecci`; a página `projetos/clube-gabriele.html` passa a exibir uma seção própria “Conquista na FECCI 2026” na galeria do Friends of Science, sem misturar essas fotos às etapas do projeto do giz.
- Restaurados os filtros de Clube de Ciências, Espaços escolares, Ensino, Biblioteca, Robótica e RPG, além de Todas as fotos. Os itens continuam em grupos separados no lightbox conforme a categoria.
- Atualizados os sufixos de cache do catálogo na Galeria e nas páginas dos clubes, junto ao script compartilhado de galerias.
- Atualizada a seção D deste guia para documentar as categorias e a associação opcional dos registros a galerias específicas de clubes.
- Verificações: `node ferramentas/validar-site.js` aprovou 25 páginas, 61 fotos e os caminhos locais; `node --check dados/galeria.js` e `node --check projetos/clubes-galerias.js` passaram; `git diff --check` não encontrou erros de whitespace (apenas avisos LF/CRLF existentes).
- Renderização local em Chrome headless confirmou os seis filtros públicos e as quatro fotos novas no HTML renderizado da Galeria. A página `projetos/clube-gabriele.html` renderizou a seção gerada “Conquista na FECCI 2026” com os quatro registros agrupados.
- Nenhuma marca de celular ou tablet foi inferida nesta alteração; as fotos estão na Galeria com legendas descritivas, sem catálogo de produtos.

## Ajuste — filtros visíveis da Galeria em telas pequenas

Data: 12 de novembro de 2026

- Após o relato de que somente Clube de Ciências aparecia, revisada a responsividade da navegação de categorias. A causa provável era a regra móvel que mantinha os filtros em uma única linha rolável, escondendo as demais opções fora da área visível.
- Em telas de até 620 px, os filtros agora quebram em várias linhas e ficam centralizados, em vez de depender de rolagem horizontal. Atualizado o sufixo de cache do CSS para `20261112-category-wrap`.
- `node ferramentas/validar-site.js` aprovou novamente 25 páginas e 61 fotos; `git diff --check` passou, com os avisos LF/CRLF já existentes.
- Revisão do HTML renderizado confirmou que as sete opções são geradas. A correção remove a rolagem horizontal móvel que deixava opções fora da tela; o novo parâmetro de versão do CSS força o navegador a buscar essa regra atualizada.
- Conferida a captura `C:\Users\rafae\Downloads\galeria.png` enviada após o ajuste: ela exibe 57 fotografias e apenas “Todas as fotos”/“Clube de Ciências”, números e filtros da cópia anterior. A renderização local atual tem 61 fotografias e os sete filtros. A captura, portanto, não corresponde ao HTML atual do diretório; não houve publicação/atualização do site remoto.

## RPG e expansão de categorias da Galeria

Data: 12 de novembro de 2026

- Conferidas visualmente as imagens do diretório `projetos/imgs-projetos/imgs-rpg/` e comparadas com a página de RPG e o catálogo. Há três registros visuais distintos: atividade em grupo, dado sobre a ficha e materiais organizados na mesa. O catálogo tinha somente dois itens; um deles associava a prévia do dado à foto de atividade em grupo.
- Corrigida a associação da foto do dado para a versão ampliada correspondente. A foto do grupo entrou como terceiro item da categoria RPG. Na página `projetos/rpg.html`, removida a variante de 1600 px da imagem de grupo do `srcset` da foto do dado, que fazia o navegador selecionar uma imagem divergente do texto alternativo.
- Adicionada a categoria “Apoio e inclusão” com cinco fotos de atividades do AEE já publicadas em `apoio/apoio.html`; o material da pasta `eventos/` contém cartaz e logotipos, não outro conjunto de fotografias para uma categoria de galeria.
- Atualizado o cache do cadastro da Galeria e o guia de manutenção.
- Resultado: a Galeria passa a ter 67 fotos em oito filtros públicos, contando “Todas as fotos”. RPG agora reúne três registros; Apoio e inclusão, cinco.
- `node ferramentas/validar-site.js` aprovou 25 páginas, 67 fotos e os caminhos locais; `node --check dados/galeria.js` passou; `git diff --check` não encontrou erros de whitespace (permanecem avisos LF/CRLF).

## Correção — imagens dos projetos e separação de premiação

Data: 13 de novembro de 2026

- Lido este checkpoint antes da revisão. O worktree estava limpo antes das alterações desta tarefa.
- Confirmadas visualmente, nos arquivos locais da pasta do Friends of Science, a impressora 3D em operação e três fotos de foguetes de garrafa: planejamento na lousa, protótipo e teste no pátio. Os arquivos já existiam e não foram copiados nem substituídos.
- Causa dos cards vazios: os registros estavam em `dados/galeria.js`, mas não tinham os campos `project` que os associam a `friends-3d` e `friends-rocket`.
- Identificada visualmente a foto dos quatro estudantes com certificados diante do painel FECCI 2026: `premiacoes/imagens/WhatsApp Image 2026-11-12 at 17.50.47.jpeg`. A associação `friends-fecci` foi removida somente desse registro; o arquivo original foi preservado e continua cadastrado na Galeria compartilhada.
- A inspeção também encontrou registros de reconhecimento da FECCI associados à seção de projeto: retrato da equipe com certificados (`17.51.13`), estudantes com os prêmios recebidos (`17.54.15`) e foto no estande/pôster (`17.54.47`). As associações foram removidas em revisão posterior descrita abaixo, após o usuário pedir a retirada integral do card da premiação.
- `dados/galeria.js` agora associa a impressora a `friends-3d` e os três registros de foguete a `friends-rocket`; a versão do cadastro foi atualizada em `projetos/clube-gabriele.html`.
- A foto específica dos quatro estudantes diante do painel deixou de integrar a galeria de projetos do Friends of Science. O arquivo original continua no mesmo diretório e o registro permanece no cadastro geral da Galeria.
- Verificações concluídas: `node ferramentas/validar-site.js` aprovou 25 páginas e 67 fotos, com caminhos locais válidos; `node --check dados/galeria.js`, `node --check projetos/clubes-galerias.js` e `git diff --check` passaram (o Git apenas reporta os avisos conhecidos de conversão LF/CRLF).
- A estrutura responsiva existente foi revisada: três colunas em desktop, duas até 800 px e uma em celular; as imagens mantêm proporção sem distorção pelo `object-fit`. Não havia navegador instalado/disponível nesta sessão para capturas renderizadas em desktop e celular.
- Arquivos modificados: `dados/galeria.js`, `projetos/clube-gabriele.html` e este checkpoint. Nenhum arquivo de imagem foi excluído, movido ou editado.

### Descrições e imagens dos cards de Impressão 3D e Foguetes de garrafa

- A pedido do usuário, os cards gerados para Impressão 3D e Foguetes de garrafa agora incluem botão “Saiba mais” com uma descrição do tema de cada atividade.
- Removidos do cadastro os campos `project: "friends-rocket"` das três fotos de foguetes. Elas deixam de aparecer no card Foguetes de garrafa; os registros da Galeria e os arquivos originais permanecem preservados.
- Mantida a associação da foto da impressora 3D ao card Impressão 3D.
- Atualizadas as versões de cache de `dados/galeria.js` e `projetos/clubes-galerias.js` em `projetos/clube-gabriele.html`.
- Verificação: validador do site aprovou 25 páginas e 67 fotos; `node --check` dos dois scripts e `git diff --check` passaram. O Git reportou somente os avisos habituais de conversão LF/CRLF.
- Arquivos alterados nesta etapa: `projetos/clubes-galerias.js`, `dados/galeria.js`, `projetos/clube-gabriele.html` e este checkpoint.

### Revisão final — card de foguetes com uma foto e remoção integral do card de premiação

- A pedido do usuário, somente a foto do protótipo (`friends-foguete-prototipo-1600.jpg` e sua prévia) ficou associada ao card Foguetes de garrafa. A foto fica no topo; abaixo vêm o título e o botão expansível “Saiba mais”, que contém a descrição. As fotos de planejamento e teste deixaram de integrar esse card, sem exclusão dos arquivos.
- Removida a definição `friends-fecci` de `projetos/clubes-galerias.js`, para que o card “Conquista na FECCI 2026” não seja gerado.
- Removidas as associações à página do Friends of Science das quatro fotos da FECCI: certificados no painel (`17.50.47`), retrato com certificados (`17.51.13`), estudantes com prêmios recebidos (`17.54.15`) e equipe junto ao pôster (`17.54.47`). Os arquivos e registros gerais da Galeria permanecem preservados, sem mover ou renomear.
- As demais fotografias de projetos e atividades do Clube de Ciências permanecem associadas aos respectivos cards.
- Alterações desta revisão: `dados/galeria.js`, `projetos/clubes-galerias.js`, `projetos/clube-gabriele.html` e este checkpoint. Nenhum arquivo de imagem foi excluído, movido ou editado.
- Verificação concluída: o card Foguetes de garrafa tem exatamente um registro associado; não restam as chaves `friends-fecci` ou `friends-presentation-giz`; os quatro arquivos originais da FECCI continuam presentes. O validador aprovou 25 páginas e 67 fotos; `node --check` dos cadastros passou; `git diff --check` passou, com apenas os avisos conhecidos LF/CRLF.
- A revisão da ordem do card foi feita na rotina de montagem: imagem inserida antes do bloco de texto, seguida por título, descrição visível e o `<details>` “Saiba mais”. A navegação visual em navegador não foi executada nesta sessão.
- Ajuste posterior solicitado: aplicada `height: auto` às fotos dos cards com a proporção comum `600 / 399`, para impedir que os atributos intrínsecos das fotos retrato ampliem as imagens dos cards de Impressão 3D e Foguetes de garrafa. Removidas somente as frases curtas visíveis sob os títulos desses dois cards; a descrição interna e o botão “Saiba mais” foram mantidos. Cache de `paginas.css` atualizado em `projetos/clube-gabriele.html`.

### Cor dos títulos e do botão dos footers azuis

- Nos footers das páginas com a classe `detail-blue` (Friends of Science e Little Scientists), os títulos dos blocos usam azul claro. O botão de retorno ao topo fica transparente no estado normal e recebe fundo azul no hover; o estado ativo mantém o tratamento azul.
- Atualizada a versão de cache de `paginas.css` em `projetos/clube-gabriele.html` e `projetos/clube-marlene.html`. O seletor fica limitado às páginas de tema azul.
- Arquivos alterados: `paginas.css`, `projetos/clube-gabriele.html`, `projetos/clube-marlene.html` e este checkpoint. A revisão de `git diff --check` não apontou erros de whitespace (permanecem apenas os avisos conhecidos de LF/CRLF).
- A pedido do usuário, adicionada uma linha horizontal (`.section-divider`) entre a apresentação do Friends of Science e a seção “Projetos e registros”, no arquivo `projetos/clube-gabriele.html`.
- A pedido do usuário, deslocado todo o conteúdo do banner do Friends of Science levemente à direita por uma regra limitada a `.gabriele-page`; atualizado o cache de `paginas.css` nessa página. Little Scientists e outros banners não foram afetados.

### Auditoria de escala visual entre páginas

- Revisados os estilos compartilhados e as referências CSS das 25 páginas HTML. A escala-base e os breakpoints de fonte são definidos globalmente em `style.css`; não foram encontrados `zoom` nem overrides de tamanho-base isolados por página.
- Encontradas referências de cache CSS antigas (outubro e 7/11) misturadas a URLs mais recentes. Isso podia deixar páginas usando cópias de folhas de estilo diferentes no navegador. Atualizados os parâmetros de cache de todos os CSS locais e imports para `20261113-scale-consistency`.
- Verificação: `node ferramentas/validar-site.js` aprovou 25 páginas, 67 fotos e caminhos locais; `git diff --check` passou. A revisão foi estática; não havia navegador disponível para comparar capturas renderizadas.
- Arquivos modificados nesta auditoria: referências CSS locais em páginas HTML e imports CSS, além deste checkpoint. O conteúdo de tipografia e escala não foi alterado.

## Registros do Little Scientists em Premiações e Conquistas — 15 de novembro de 2026

- Lidos o checkpoint de continuidade, a página existente `premiacoes.html`, seus estilos e scripts, a página do Clube Little Scientists e o documento Word `eventos clube publicações.docx`.
- A página existente foi alimentada por dados em `dados/premiacoes.js`, mantendo o layout geral, cabeçalho, rodapé e tipografia compartilhada. Registros separados por evento, com edição futura concentrada nos dados.
- Incluídos em ordem cronológica reversa os três eventos de 2025: XI EREBIO SUL (3 trabalhos apresentados em comunicação oral e publicados nos anais), VII SLEC (2 trabalhos) e III Feira Proficiências / III Mostra de Robótica (2 premiações: Trabalho Destaque e Primeiro Lugar — Voto Popular).
- Cadastrados os autores/participantes, títulos, datas e locais conforme as informações fornecidas. As participações do SLEC e EREBIO não receberam prêmios.
- Listadas e visualizadas todas as 11 imagens da pasta. Usadas as sete imagens cujos nomes correspondem aos títulos dos trabalhos; as quatro fotos WhatsApp foram identificadas visualmente como registros da FECCI 2026 e não foram associadas aos eventos de 2025. Os originais ficaram intactos.
- Fotografias distribuídas pelos trabalhos correspondentes; lightbox compartilhado do site mantido com navegação agrupada por evento. Cards de premiação têm destaque visual separado das participações/publicações.
- Arquivos desta tarefa: `premiacoes.html`, `premiacoes.css`, `premiacoes.js`, `dados/premiacoes.js` e este checkpoint. As alterações preexistentes em outros arquivos do worktree foram preservadas.
- Verificações: `node --check premiacoes.js`, `node --check dados/premiacoes.js`, `node ferramentas/validar-site.js` (25 páginas, 67 fotos, links locais e dados válidos), `git diff --check` e abertura/decodificação de todas as imagens passaram. `git diff --check` mostrou apenas avisos CRLF/LF já conhecidos. Não foi feita captura em navegador nesta sessão.
- Pendências: nenhuma associação de imagem pendente; as quatro imagens da FECCI não foram usadas nesta página.

## Correção solicitada — preservar Friends of Science e reativar pesquisa — 15 de novembro de 2026

- Corrigida a página de Premiações para manter o registro FECCI 2026 do Friends of Science junto aos novos conteúdos do Little Scientists. A conquista do Friends não substitui nem remove os três eventos do Little Scientists.
- Reintegrados o 1º lugar em Cultura Oceânica, o trabalho “Giz Sustentável: Reaproveitamento e reconstituição de sobras de giz de lousa”, a descrição do reaproveitamento de giz, os prêmios Celular, MacBook e Tablet, o link para a página do Friends of Science e os três registros fotográficos antes usados (estande/cartaz, prêmios e equipe com certificados). Não foram acrescentados data, local ou nomes de participantes que não constavam no cadastro anterior.
- Reativados filtros em formato de categorias, inspirados na Galeria, junto com pesquisa textual combinável. As categorias separam Friends of Science, premiações de 2025 e participações científicas. A pesquisa considera dados do evento e dos trabalhos, incluindo autores, títulos, descrições, prêmios, legendas e textos alternativos, ignorando diferenças de acentuação e maiúsculas/minúsculas.
- O lightbox mantém navegação agrupada por evento; os resultados escondidos pelos filtros/pesquisa ficam desativados na navegação de imagens.
- Arquivos desta correção: `premiacoes.html`, `premiacoes.css`, `premiacoes.js`, `dados/premiacoes.js` e este checkpoint. As imagens originais foram mantidas.

## Ajuste — ordem cronológica, agrupamento anual e enquadramento de fotos — 15 de novembro de 2026

- Os registros são ordenados por ano decrescente e, quando há data cadastrada, por data decrescente. O padrão começa por 2026 e segue para 2025; os eventos de 2025 aparecem de outubro a julho.
- Criados cabeçalhos visuais por ano. Os grupos sem eventos correspondentes ficam ocultos quando filtros ou pesquisa reduzem os resultados.
- Corrigido o enquadramento das fotografias: removida a proporção fixa que levava ao corte, e as imagens passaram a manter a proporção original, com `object-fit: contain` e limites de tamanho. Os arquivos de baixa resolução são exibidos sem ampliação artificial; a qualidade intrínseca desses arquivos não foi alterada.
- Atualizado o parâmetro de cache de `premiacoes.css` e `premiacoes.js` em `premiacoes.html`.
- Arquivos alterados nesta etapa: `premiacoes.js`, `premiacoes.css`, `premiacoes.html` e este checkpoint. Nenhum arquivo original de imagem foi modificado.

## Correção de nitidez do lightbox e organização do card Friends — 15 de novembro de 2026

- A correção de resolução do lightbox foi condicionada à classe `awards-page`; as demais páginas mantêm o comportamento anterior. O CSS global (`style.css`) foi restaurado ao estado que tinha antes desta correção, e a regra de apresentação nativa foi localizada em `premiacoes.css`.
- O lightbox de Premiações agora dimensiona a fotografia pelo tamanho real do arquivo e pelo espaço disponível na tela. Os níveis de zoom acima da resolução nativa ficam desativados para evitar pixelização causada por ampliação; imagens grandes ainda podem ser ampliadas até o limite de pixels do original.
- O card do Friends of Science recebeu maior espaçamento entre identificação do evento, classificação, trabalho, prêmios e fotografias. Mantidas as informações registradas e sem datas/autores adicionais.
- Nenhum conteúdo foi incluído em outras páginas. Arquivos da etapa: `comum.js` (ramo condicionado a `awards-page`), `premiacoes.css`, `premiacoes.html` e este checkpoint.

## Revisão geral da página de Premiações — 15 de novembro de 2026

- Alinhados o canonical e o `og:url` da página ao domínio Vercel confirmado no checkpoint. O sitemap e o robots.txt continuam fora do escopo desta alteração, conforme a preferência de manter o trabalho restrito à página de Premiações.
- Removida a margem adicional entre eventos do mesmo ano; o espaçamento passa a ser controlado somente pelo `gap` do grupo anual.
- Incluídas as dimensões originais das dez fotografias usadas nos registros, emitidas como atributos `width` e `height` nas imagens para reservar a proporção e reduzir deslocamentos durante o carregamento.
- A região de busca e filtros recebeu o papel acessível `search` e o rótulo já existente, para ser anunciada como landmark pelos leitores de tela.
- Atualizadas as referências de cache da página, do CSS, do JavaScript de apresentação e do cadastro de dados.
- Arquivos alterados: `premiacoes.html`, `premiacoes.css`, `premiacoes.js`, `dados/premiacoes.js` e este checkpoint. Nenhuma outra página ou imagem foi alterada.
- O endereço público não pôde ser aberto pela ferramenta de navegação; a URL usada é a registrada como confirmada no checkpoint. Esta etapa não incluiu renderização visual em navegador.

## Filtros de Premiações — categoria Little Scientists — 15 de novembro de 2026

- Unificadas as categorias dos três eventos do Little Scientists em um único filtro “Little Scientists”, abrangendo as duas premiações da III Feira e as participações do VII SLEC e XI EREBIO SUL.
- Removidos somente os filtros “Premiações 2025” e “Participações científicas”. Os rótulos internos dos eventos que distinguem premiações de participações foram mantidos, assim como todo o conteúdo, autores e fotografias.
- Mantido o filtro “Friends of Science” separado.
- Os filtros visíveis agora são “Todas as categorias”, “Friends of Science” e “Little Scientists”; as categorias internas de cada evento continuam indicando se é premiação ou participação científica.
- Atualizadas as referências de cache do cadastro e do script de filtros.
- Arquivos alterados: `dados/premiacoes.js`, `premiacoes.js`, `premiacoes.html` e este checkpoint. Nenhuma outra página ou imagem foi modificada.
- Verificação concluída: `node --check premiacoes.js`, `node --check dados/premiacoes.js` e `node ferramentas/validar-site.js` passaram; o validador confirmou 25 páginas e links locais válidos.

## Padronização de altura e espaçamento das seções — 16 de novembro de 2026

### Análise inicial

- Lidos `CHECKPOINT-CONTINUIDADE.md` e `GUIA_DE_MANUTENCAO.md` antes de iniciar. O guia informa 25 páginas HTML independentes e recomenda verificar mudanças compartilhadas em páginas diferentes.
- O `git status --short` estava limpo antes desta tarefa; as alterações existentes do histórico foram preservadas.
- Mapeadas as 25 páginas HTML e suas seções `<section>`, incluindo as páginas de erro, as páginas legais e a página de referências. As páginas 404/offline e as listas de referências não são seções de conteúdo institucional e devem manter seu comportamento próprio.
- Na Home, `.calendar-section` é um grid em duas colunas, com `align-items: center`, iframe do calendário de 410 px (500 px em telas grandes) e ações. O espaçamento base vem de `.section`; `.home-page .section` reduz o padding para 70/76 px no desktop e 54/60 px em telas estreitas. Em tablet/celular, o Calendário empilha texto e PDF e reduz o iframe para 390 px.
- O Calendário serve de referência pela composição centralizada e pela área visual ampla; suas alturas não devem ser copiadas para galerias extensas, listas longas ou formulários. Seções com conteúdo grande precisam continuar crescendo sem corte.
- A inspeção inicial identificou variação entre o espaçamento menor da Home, seções próprias de páginas internas sem `.section` e regras específicas de projetos, eventos, biblioteca, apoio, premiações, galeria e Sobre Nós. Nenhuma alteração de layout foi iniciada nesta etapa.
- Limitação de conferência: não foram encontrados executáveis `msedge`, `chrome` ou `chromium`, nem módulos locais Playwright/Puppeteer. A disponibilidade de navegador será reavaliada antes da conferência final; validações estáticas podem ser executadas localmente.

### Execução

- Em `style.css`, criada uma regra reutilizável para as seções principais identificadas nas páginas Home, Cursos, Ensino Regular/Técnico, Projetos, Clubes, AEE, Biblioteca, Eventos, Galeria, Premiações e Sobre Nós. A regra não seleciona rodapés, banners já dimensionados, cards individuais nem o bloco compacto de eventos da Home.
- Em desktop e notebooks, as seções selecionadas usam `min-block-size: clamp(620px, 100svh, 980px)` e padding vertical fluido; o conteúdo maior continua definindo uma altura natural superior. O grid existente pode centralizar seus itens com `align-content: center`.
- Em tablets em retrato (601–800 px), o mínimo adapta-se a `clamp(680px, calc(100svh - 24px), 940px)`. Em telas até 600 px, a altura mínima volta a `auto` e o padding diminui para manter leitura e rolagem natural. Em telas baixas na horizontal, a altura mínima também é removida.
- A Home mantém a composição em colunas do Calendário em desktop e tablet horizontal; nas larguras em que o CSS existente empilha conteúdo, a regra mantém fluxo vertical. Galerias, listas e conteúdos extensos podem crescer além do viewport, sem altura fixa ou corte.
- Atualizados os parâmetros de cache da folha global nos arquivos que a carregam diretamente ou por import: `index.html`, `paginas.css`, `apoio/apoio.css`, `biblioteca/biblioteca.css`, `ensino-medio/ensinomedio.css`, `projetos/projetos.css`, `referencias/referencias.css` e `sobrenos/sobrenos.css`.
- Verificação estática: `node ferramentas/validar-site.js` aprovou as 25 páginas, 67 fotos e os caminhos/cadastros locais; `git diff --check` não apontou erros de whitespace. Persistem somente os avisos habituais de conversão LF/CRLF.
- Conferência visual tentada com Edge e Chrome headless. O Edge encerrou com falha no processo gráfico; a captura do Chrome ficou branca e a segunda tentativa não produziu imagem. Portanto, as cinco resoluções solicitadas (1440×900, 1366×768, 768×1024, 390×844 e 360×800), além das intermediárias e orientação horizontal, ainda precisam de captura válida em navegador interativo. Nenhum screenshot foi considerado aprovado.
- Arquivos alterados nesta tarefa: `style.css`, os oito arquivos de CSS/HTML acima com versão de cache atualizada e este checkpoint. Nenhum texto, imagem ou funcionalidade do site foi removido ou substituído. Não houve commit, publicação ou deploy.

### Refinos solicitados na Home — 16 de novembro de 2026

- Concluídos os refinamentos de Biblioteca, AEE, Premiações e Localização/Contato; ajustados também os títulos e as seções de conexão dos clubes azuis.
- Biblioteca na Home: `.home-library.section` volta a acompanhar a altura natural da foto e do painel de texto, sem mínimo de viewport nem padding interno; a grade estica os dois painéis juntos. Acrescentado espaçamento explícito entre o card e Premiações para que os blocos não se encostem nem se sobreponham.
- AEE na Home: altura mínima limitada a `clamp(520px, 72svh, 700px)` em desktop; em tablets retrato fica natural e cresce somente se o conteúdo empilhado exigir. A página completa de AEE não foi alterada.
- Premiações na Home: o retângulo passou a ter mínimo responsivo entre 500 e 600 px em telas maiores, com conteúdo reorganizado em três destaques confirmados no cadastro: 1º lugar em Cultura Oceânica na FECCI 2026; três trabalhos apresentados e publicados no EREBIO SUL 2025; duas premiações na III Feira Proficiências/III Mostra de Robótica. Em celular, o bloco cresce pelo conteúdo e o botão fica na sequência imediata do título, sem uma linha vazia na grade.
- Localização/Contato na Home: mínimo da seção reduzido para `clamp(560px, 92svh, 860px)` (90svh em tablet retrato); os painéis diminuem um pouco o padding e o mapa fica entre 280 e 340 px em telas maiores.
- Auditoria dos rodapés azuis: as únicas páginas com `detail-blue` são Friends of Science (Gabriele) e Little Scientists (Marlene). O hover e o foco dos links do footer agora usam azul claro; o botão de retorno ao topo já possuía hover azul e foi preservado.
- Nos heros das páginas dos clubes, removida somente a palavra “CLUBE” dos títulos: agora exibem “FRIENDS OF SCIENCE” e “LITTLE SCIENTISTS”. Os metadados e os textos de outras áreas continuam como estavam.
- A seção final de Instagram e acesso ao outro clube, presente nas duas páginas, agora tem `min-height: 100svh` e centralização do conteúdo em telas maiores. Em tablets/celulares, os cards empilham conforme as regras existentes e podem aumentar a seção naturalmente.
- Atualizado o cache de `style.css` na Home e o cache de `paginas.css` nas 15 páginas HTML que o carregam, para publicar as regras novas também quando houver CSS guardado no navegador.
- Verificação: `node ferramentas/validar-site.js` aprovou 25 páginas, 67 fotos e caminhos locais; `git diff --check` passou, com os avisos conhecidos de LF/CRLF. A conferência visual por navegador ainda não foi possível: as tentativas headless registradas acima falharam na renderização de screenshots.
- Não houve commit, publicação ou deploy.
- Menu responsivo: em `comum.js`, o menu fecha ao clicar fora dele; continuam ativos o fechamento ao escolher um link, o botão de alternância e a tecla Esc. Atualizados os parâmetros de cache do script nas 24 páginas que o carregam.
- Centralização vertical: a regra reutilizável agora transforma as seções principais selecionadas em grids de uma coluna quando necessário, permitindo centralizar o conjunto de conteúdo dentro da altura disponível sem interferir nas grades internas. A Biblioteca usa rolagem de âncora calculada para deixar seu card natural no centro da tela, sem criar faixas vazias no próprio retângulo.
- Home — Ensino e Projetos: os banners de fundo e as duas seções de cards passaram a ocupar no mínimo `100svh` (com fallback para `100vh` nos banners). Os títulos, cards e demais elementos permanecem centralizados; quando o conteúdo empilhado ultrapassa a tela, a seção cresce.
- Atualizados os parâmetros de cache de `style.css`, `paginas.css` e folhas que importam o CSS global, além dos links de folhas específicas afetados, para evitar cópias antigas no navegador.
- Verificações finais: `node --check comum.js`, `node ferramentas/validar-site.js` (25 páginas, 67 fotos) e `git diff --check` passaram. A conferência visual continua sem captura válida pelas falhas de renderização headless registradas acima.
- Nenhum commit, publicação ou deploy foi realizado.

## Refinos adicionais da Home — 16 de novembro de 2026

- AEE: reduzido mais um pouco o mínimo do bloco da Home, de `clamp(520px, 72svh, 700px)` para `clamp(460px, 60svh, 580px)`; o conteúdo continua podendo aumentar a altura. O botão “Conheça o AEE” teve a largura mínima responsiva ampliada para `clamp(230px, 20vw, 270px)`.
- Eventos: reduzida discretamente a largura máxima do destaque único para 500 px e a altura das linhas de múltiplos cards em telas grandes para `clamp(280px, 22vw, 300px)`. Os limites de telas menores que favorecem a leitura permanecem.
- Calendário: o destino da âncora agora começa no topo da seção. Em celulares, o iframe e os espaços entre conteúdo e botões foram ajustados para manter as ações visíveis com mais folga.
- Contato: removida a altura mínima proporcional à tela que podia disputar espaço com o conteúdo da seção. A altura passa a seguir os painéis e pode crescer naturalmente; o destino do link do header começa no início do bloco. O padding responsivo foi ajustado sem impor altura fixa.
- Atualizado o parâmetro de cache de `style.css` em `index.html`.
- Validações desta etapa: serão registradas após a execução dos validadores abaixo. A verificação visual por screenshot segue limitada pelas falhas de renderização headless documentadas na análise inicial; nenhuma captura inválida foi tratada como aprovada.
- Validações concluídas: `node --check comum.js`, `node ferramentas/validar-site.js` (25 páginas, 67 fotos, dados e links locais conferidos) e `git diff --check` passaram. Os avisos de LF/CRLF são os já conhecidos do repositório. A validação visual headless continua indisponível pelas falhas registradas anteriormente.

## Rodapés e painéis de Contato/Localização — 16 de novembro de 2026

- Removido o link “Eventos” da lista de referências dos 24 rodapés do site, inclusive da própria página de Eventos. O acesso à seção e à página de Eventos continua disponível nas áreas de navegação e conteúdo.
- Mantidos os mesmos três links restantes de referências — Consultar referências, Acessibilidade e Privacidade — em todos os rodapés. Não houve alteração nas cores ou nos temas: páginas com footer azul permanecem azuis, e as páginas com footer laranja permanecem laranjas. A retirada não altera a grade estrutural nem a posição do botão de retorno ao topo.
- Contato/Localização na Home: diminuídos o padding dos painéis, a altura do mapa, as margens dos controles e o espaçamento da seção. No celular, o mapa fica com 210 px e os quatro controles são organizados em duas colunas; todo o conteúdo continua no fluxo natural.
- A largura do botão “Conheça o AEE” foi ampliada responsivamente e o bloco AEE recebeu nova redução de altura. Os destinos de Calendário e Contato também foram alinhados para iniciar no topo das respectivas seções.
- Verificações: validador do site e conferência de sintaxe executados após as mudanças; captura visual ainda não foi aprovada, pois o navegador headless falhou anteriormente.

## Fotos de Premiações na Galeria e últimos refinamentos da Home — 16 de novembro de 2026

- Comparadas as referências de imagem de `dados/premiacoes.js` com o catálogo `dados/galeria.js`. Dez imagens usadas na página de Premiações: as três fotos FECCI já cadastradas e sete fotografias dos eventos de 2025 que ainda não estavam na Galeria.
- Cadastradas as sete fotos ausentes em `dados/galeria.js`, com texto alternativo, legenda e dimensões existentes no cadastro de Premiações. Não foram geradas ampliações nem cópias das imagens originais. A categoria é atribuída pelo caminho `premiacoes/imagens/` como `science-space` (Clube de Ciências).
- A conferência por script confirmou zero fotos de Premiações faltando na Galeria e todas as 11 entradas que usam a pasta de Premiações na categoria Clube de Ciências. Uma das quatro fotos FECCI que já estavam na Galeria continua cadastrada mesmo sem uso atual na página de Premiações.
- Atualizados os parâmetros de cache do catálogo de Galeria nas páginas que o carregam (`index.html`, Galeria e páginas dos dois clubes).
- Contato/Localização: em telas a partir de 801 px, os painéis agora ficam centralizados verticalmente entre si e dentro de uma seção com mínimo responsivo; a altura cresce se o conteúdo exigir. Em tablets retrato há centralização com mínimo próprio, enquanto celulares mantêm fluxo natural sem altura forçada.
- AEE na Home: reduzidos novamente o mínimo de altura, o padding, o vão entre colunas e a margem inferior. O divisor imediatamente anterior ao bloco foi deslocado para cima, mantendo separação visual da seção.
- Atualizada a versão de cache de `style.css` em `index.html`.
- Validações: `node --check dados/galeria.js`, `node --check dados/premiacoes.js`, `node ferramentas/validar-site.js` (25 páginas, 74 fotos no catálogo) e `git diff --check` passaram. A conferência de referências confirmou que todas as fotos usadas em Premiações estão na Galeria e classificadas como Clube de Ciências. A captura visual em navegador continua pendente, conforme a limitação de renderização registrada acima.

## Alinhamento dos heros de Ensino e Projetos — 16 de novembro de 2026

- Os destinos `#ensino` e `#projetos` ainda herdavam um `scroll-margin-top` de 28 px, configurado para conteúdo comum. Como ambos identificam heros dimensionados pela viewport, esse deslocamento deixava uma faixa da área anterior no topo e fazia a próxima seção entrar cedo no enquadramento ao navegar pelo header.
- Zerada a margem de rolagem somente nesses dois destinos da Home; os heros mantêm `min-height: 100svh` e as seções de cards continuam com altura mínima de tela e crescimento natural.
- Atualizado o parâmetro de cache da folha global em `index.html`.
- Verificações: `node ferramentas/validar-site.js` (25 páginas e 74 fotos) e `git diff --check` passaram. A captura visual continua limitada pela falha de renderização headless previamente registrada.
- Complemento: ampliado o espaço visual entre os cards de Projetos e o bloco AEE; o divisor foi reposicionado para cima e o AEE começa mais abaixo, mantendo os blocos visualmente separados. A correção dos destinos `#ensino` e `#projetos` remove o deslocamento que deixava uma faixa da seção vizinha no enquadramento.

## Alinhamento dos painéis de Contato e Localização — 16 de novembro de 2026

- Na Home, os itens da grade de Contato voltaram a usar `align-items: stretch` em telas maiores. Assim, os painéis de Localização e Contato ocupam a mesma altura de linha, definida pelo conteúdo mais alto, sem altura fixa nem corte.
- Validação: `node ferramentas/validar-site.js` e `git diff --check` passaram; o validador reconheceu 25 páginas e 74 fotos.

## Correção de centralização do Contato após navegação — 16 de novembro de 2026

- Identificado conflito de especificidade: a regra desktop que deveria aplicar a altura mínima e centralização era menos específica que a regra base da seção, então os painéis não tinham espaço de grade para centralizar.
- Corrigida a especificidade; em telas a partir de 801 px, a seção volta a ter mínimo responsivo e os painéis são centralizados na área visível ao acessar pelo link do header. O `scroll-margin` acompanha a diferença entre a altura da viewport e a altura da seção para centralizar o bloco no viewport.
- Em telas baixas (até 600 px de altura), a altura mínima e o ajuste de âncora são removidos para preservar o fluxo natural e evitar cortes.
- Atualizado o parâmetro de cache de `style.css` na Home.
- Validação: `node ferramentas/validar-site.js` e `git diff --check` passaram; 25 páginas e 74 fotos conferidas.

## Bloqueio de arraste das logos e compactação de Documentos — 16 de novembro de 2026

- Adicionado `draggable="false"` às 50 imagens da logo encontradas nos 25 arquivos HTML, abrangendo cabeçalhos, rodapés, página de erro e página offline. O clique nos links que contêm a logo permanece ativo.
- A página Ensino Médio > Documentos recebeu cartões mais compactos: menos padding e margens, descrição sem altura mínima artificial e pré-visualização do PDF dimensionada pela altura do viewport. Em tablets e celulares, os cartões empilham e os viewers usam uma altura menor, preservando rolagem natural para ler os documentos.
- Atualizado o parâmetro de cache de `documentos.css` em `ensino-medio/documentos.html`.
- Validações: todos os 50 usos de logo estão com arraste desativado; `node --check ensino-medio/documentos.js`, `node --check dados/documentos-ensino.js`, `node ferramentas/validar-site.js` (25 páginas, 74 fotos) e `git diff --check` passaram.

## Nova premiação Friends of Science — FECCI 2025 — 16 de novembro de 2026

- Cadastrado em Premiações o trabalho “PROTÓTIPO DE SEGUIDOR SOLAR CONTROLADO POR ARDUINO”, do Friends of Science, com 2º lugar na categoria Cultura Oceânica em 2025. O registro inclui o resumo fornecido, os três nomes, vínculo institucional, contato de e-mail e palavras-chave. Não foi inventada data nem local específico da feira.
- Renomeadas as sete fotos adicionadas hoje com o prefixo `fecci-2025-seguidor-solar-arduino-` e descritores da cena (equipe, premiação, pôster, estande e demonstração). As sete foram associadas à nova premiação e incluídas também no catálogo da Galeria, classificadas na categoria Clube de Ciências. Os arquivos de imagem foram renomeados, sem edição do conteúdo visual.
- Atualizadas as referências de cache da página de Premiações, do catálogo da Galeria e dos pontos que carregam suas fotos. Nenhum conteúdo foi acrescentado à seção/aba Projetos da Home.
- Validações: `node --check premiacoes.js`, `node --check dados/premiacoes.js`, `node --check dados/galeria.js`, `node ferramentas/validar-site.js` (25 páginas, 81 fotos na Galeria) e `git diff --check` passaram. A validação visual em navegador continua pendente pela indisponibilidade de captura renderizada já registrada.

## Separação da introdução e dos documentos institucionais — 16 de novembro de 2026

- Em `ensino-medio/documentos.html`, a apresentação textual agora fica em uma seção própria (`#introducao-documentos`). Os cartões e os viewers dos PDFs ficam em uma segunda seção (`#documentos`), sem o texto introdutório dentro dela.
- O link “Documentos” do header continua apontando para `#documentos` e agora leva diretamente à seção dos arquivos. A nova seção preserva layout responsivo: mínimo de viewport em desktop e altura natural em telas menores.
- Atualizado o parâmetro de cache de `documentos.css`.
- Validações: `node ferramentas/validar-site.js` (25 páginas, 81 fotos), `git diff --check` e verificação da âncora para a seção de documentos passaram.

## Filtros por ano e reorganização das fotos FECCI — 16 de novembro de 2026

- No sistema de busca de Premiações, separados os controles de clube e ano. Os anos são gerados a partir dos registros disponíveis e aparecem em ordem decrescente; neste momento, 2026 e 2025, além da opção “Todos os anos”. Os filtros de clube, ano e texto são combináveis.
- Na entrada FECCI 2025 do Friends of Science, reorganizada a ordem da galeria: a foto panorâmica da entrega da premiação foi movida para o final e recebe uma apresentação compacta. As demais fotos do mesmo trabalho usam uma grade responsiva com quadros de proporção uniforme.
- Validação de dados confirmou que as sete fotos do registro existem na Galeria, classificadas em Clube de Ciências, e que a panorâmica é a última foto. A âncora `#documentos` também foi verificada na seção que contém somente os arquivos.
- `node --check premiacoes.js`, `node --check dados/premiacoes.js`, `node ferramentas/validar-site.js` (25 páginas, 81 fotos) e `git diff --check` passaram.

## Filtro geral de Premiações — 16 de novembro de 2026

- Alterado o filtro geral para “Todos os prêmios”, e o título do grupo para “Categoria”. A introdução e o rótulo acessível da lista também passaram a descrever as conquistas da comunidade escolar, sem restringir a página aos clubes de Ciências.
- As categorias agora são derivadas dos próprios registros: usam o grupo configurado quando houver e, em registros futuros sem grupo/filtro específico, recorrem à categoria do evento. O filtro “Todos os prêmios” sempre mantém visíveis registros de qualquer grupo.
- Atualizado o parâmetro de cache de `premiacoes.js`.
- Validações: `node --check premiacoes.js`, `node ferramentas/validar-site.js` (25 páginas, 81 fotos) e `git diff --check` passaram.

## Ajuste dos filtros de Premiações — opções fixas solicitadas

- Fixada a lista de categorias exatamente nas três opções solicitadas: “Todos os prêmios”, “Friends of Science” e “Little Scientists”. A opção geral inclui todos os registros, inclusive prêmios futuros que não sejam de clubes.
- Os filtros de ano foram mantidos como estavam (Todos os anos, 2026 e 2025).
- Atualizado o parâmetro de cache de `premiacoes.js`.

## Ajuste de espacamento da Biblioteca e do AEE na Home

- Na pagina da Biblioteca, a hero agora usa a altura da viewport em todos os tamanhos de tela; removidos os minimos fixos menores que deixavam a secao seguinte aparecer junto da hero.
- Removida a margem de rolagem das ancoras internas da Biblioteca para que, ao navegar, a hero anterior nao fique visivel como uma faixa sobre a secao selecionada.
- Na Home, a ancora da Biblioteca deixa de centralizar o card no viewport, posicao que mantinha parte do bloco do AEE visivel ao navegar ate a Biblioteca. O card passa a iniciar no topo da area de conteudo.
- O bloco do AEE voltou a altura natural do conteudo, com espacamento vertical reduzido em desktop, evitando que se estenda visualmente sobre a Biblioteca.
- Atualizadas as referencias de cache dos estilos da Home e da pagina da Biblioteca.
## Separacao visual entre Biblioteca e Premiacoes na Home

- A secao da Biblioteca na Home agora reserva ao menos uma viewport completa e centraliza verticalmente o card sem esticar sua altura interna. Isso impede que o bloco seguinte, Premiacoes, apareca junto quando a navegacao chega a Biblioteca.
- A altura segue naturalmente o conteudo em telas menores ou quando a composicao empilhada exceder a viewport; nao foi adicionada altura fixa nem corte.
- Atualizado o cache de `style.css` em `index.html`.
## Biblioteca interna: todas as secoes principais em tela cheia

- Aplicada altura minima de `100svh` (com fallback `100vh`) a todas as secoes principais da pagina interna da Biblioteca: introducao, destaque com imagem, acervo, galeria e orientacoes. A hero ja ocupa uma viewport.
- As secoes sao centralizadas verticalmente e mantem altura natural maior quando o conteudo excede a tela; em celulares e tablets o conteudo empilhado pode expandir a secao sem corte ou rolagem interna.
- As ancoras internas alinham a secao selecionada ao topo da viewport, sem deixar a anterior sobreposta.
- Atualizados os parametros de cache da folha local e da folha global importada.
## Ajuste do proprio card Biblioteca na Home

- A altura de viewport foi transferida para o card `.home-library` em si: o card agora ocupa a altura da tela e seus dois paineis internos se estendem juntos, sem uma moldura ou quadrado externo com espaco vazio.
- Em celular, a composicao continua empilhada; o card preenche a viewport quando o conteudo permite e cresce naturalmente quando a leitura exige mais altura.
- Atualizado o cache de `style.css` na Home.
## Secao e filtro de Reportagens em Premiacoes

- Adicionada categoria independente `Reportagens`; ao seleciona-la, a lista de eventos de premiacao e substituida por uma area propria de reportagens, sem misturar materias com os premios dos clubes.
- Incluidos os dois videos informados: o video da TV Parana Turismo sobre protagonismo feminino na Rede de Clubes de Ciencia e o reel do 41 News Curitiba sobre a homenagem as merendeiras escolares. As descricoes resumem o assunto sem atribuir a reportagem das merendeiras especificamente a escola.
- Pesquisa e filtros por ano tambem se aplicam as reportagens; a lista de anos continua mostrando os anos disponiveis nos registros.
- Atualizados os parametros de cache dos estilos e scripts da pagina.
## Video do YouTube incorporado em Premiacoes

- O video da TV Parana Turismo agora e carregado diretamente dentro do card de reportagem com o `iframe` responsivo solicitado. O iframe conserva permissao de tela cheia e carregamento adiado; o reel do Instagram permanece como link externo.
- Atualizadas as referencias de cache dos arquivos da pagina de Premiacoes.
## Correcao de erro 153 no player do YouTube

- Ao carregar a reportagem em uma pagina HTTP/HTTPS, o iframe agora informa a origem real (`window.location.origin`) no parametro `origin` e preserva `strict-origin-when-cross-origin`, que e a politica recomendada pelo YouTube.
- Quando `premiacoes.html` e aberto diretamente como arquivo (`file://`), o navegador nao fornece um HTTP Referer ao player; nesse caso, a pagina apresenta uma explicacao curta e mantem o botao para abrir o video no YouTube, em vez de exibir o player com erro 153. Para reproducao incorporada na pre-visualizacao local, a pagina deve ser servida por HTTP/HTTPS.
- Atualizados os caches da folha de estilos e do script de Premiacoes.
- Validacoes: sintaxe dos dois scripts, validador do site (25 paginas) e `git diff --check` passaram.
## Ajuste final do iframe de Reportagens

- O card da TV Parana Turismo agora contem no HTML o iframe literal enviado pelo usuario, inclusive o `si=5QFa_8LHRJbcA-YU`. O player nao e mais montado por JavaScript nem recebe parametros extras na URL.
- O iframe preserva as dimensoes fornecidas no HTML e se adapta ao card por CSS.
- O filtro de Reportagens trata o card estatico junto com os cards gerados para outras materias.
- Observacao tecnica: se esta pagina for aberta como `file://`, o navegador nao envia HTTP Referer e o YouTube bloqueia o embed com erro 153. A reproducao incorporada requer abrir o site sob HTTP/HTTPS; o codigo fornecido continua literal no HTML.
## Reel do Instagram incorporado em Reportagens

- O reel do 41 News Curitiba agora aparece incorporado no proprio card por um iframe do endpoint publico `/reel/{id}/embed/captioned/`. O link direto continua disponivel como alternativa.
- Criada uma altura responsiva maior para o iframe vertical do Instagram; o video do YouTube permanece em 16:9.
- O card fixo do Instagram usa os mesmos filtros de categoria, pesquisa e ano da secao de Reportagens.
- Atualizados os caches de CSS e JavaScript da pagina.## Compactacao dos cards de Reportagens

- Reduzidos os espacos internos do container e dos cards, bem como as margens do titulo, da fonte e do player.
- Os cards alinham pelo topo e preservam altura natural: o card do YouTube nao estica junto do reel vertical do Instagram.
- A altura do reel permanece responsiva para exibir o formato vertical sem corte.
- Atualizado o cache de `premiacoes.css`.## Compactacao do card do reel do Instagram

- O card do Instagram agora inicia recolhido, com opcao para expandir e reproduzir o reel incorporado. Assim, a altura inicial do card fica compacta como a do YouTube, sem cortar o video; o visitante abre o player quando quiser.
- Reduzida a altura responsiva do player expandido e mantido o link externo do Instagram.
- Atualizado o cache de `premiacoes.css`.

## Ajustes em Premiações e Clubes de Ciências — 16 de novembro de 2026

- Removido o segundo parágrafo após o título “Pesquisa, participação e reconhecimento” em `premiacoes.html`.
- Atualizados os nomes de orientação nos cartões “Informações rápidas”: Gabriele Cristine da Silva em `projetos/clube-gabriele.html` e Marlene Salete Koch Lins em `projetos/clube-marlene.html`.
- No registro FECCI 2025 de 2º lugar em Cultura Oceânica, removidas a afiliação da escola e o e-mail. A renderização das palavras-chave foi movida para logo após a descrição e antes de “Autores e participantes” em `premiacoes.js`; as palavras-chave existentes foram preservadas em `dados/premiacoes.js`.
- Validações concluídas: `node --check premiacoes.js`, `node --check dados/premiacoes.js`, `node ferramentas/validar-site.js` (25 páginas, 81 fotos) e `git diff --check`.
- Arquivos alterados: `premiacoes.html`, `premiacoes.js`, `dados/premiacoes.js`, `projetos/clube-gabriele.html`, `projetos/clube-marlene.html` e este checkpoint.

## Programas educacionais e privacidade nas fotografias — 27 de novembro de 2026

- Criada `projetos/programas-educacionais.html` com estilos próprios em `projetos/programas-educacionais.css`. A Home ganhou um acesso a essa página na área de Projetos, e a URL foi incluída em `sitemap.xml`.
- A página apresenta Ganhando o Mundo, Robótica Paraná e Agrinho em blocos independentes. Explica objetivos, aprendizagens, formas gerais de participação e onde confirmar requisitos, chamadas e prazos. Não afirma que há inscrições abertas; critérios e calendários são direcionados aos editais e canais oficiais. A Robótica estadual também aponta para a página local já existente.
- Fontes oficiais consultadas: [Ganhando o Mundo — Seed-PR](https://www.educacao.pr.gov.br/programa/ganhando-mundo), [Robótica Paraná — Seed-PR](https://www.educacao.pr.gov.br/programa/robotica-parana) e [Agrinho — Sistema FAEP/SENAR-PR](https://www.sistemafaep.org.br/agrinho/). A página registra que as atividades e premiações do Agrinho 2026 já foram divulgadas e recomenda conferir futuras chamadas nas fontes responsáveis.
- Usado o GIMP 3.2.4 para pixelizar individualmente os rostos identificáveis, mantendo os arquivos, nomes e dimensões originais. A referência visual foi a Hero Section de RPG `projetos/imgs-projetos/imgs-rpg/img-rpg-hero1600x1064.webp`, que já utiliza pixelização localizada; o mesmo efeito GEGL (`gegl:pixelize`) foi aplicado às novas edições.
- Fotografias atualizadas em `premiacoes/imagens/` (16 arquivos): `WhatsApp Image 2026-11-12 at 17.50.47.jpeg`, `WhatsApp Image 2026-11-12 at 17.51.13.jpeg`, `WhatsApp Image 2026-11-12 at 17.54.15.jpeg`, `WhatsApp Image 2026-11-12 at 17.54.47.jpeg`, `fecci-2025-seguidor-solar-arduino-autoras-estande.jpeg`, `fecci-2025-seguidor-solar-arduino-demonstracao.jpeg`, `fecci-2025-seguidor-solar-arduino-entrega-premiacao.jpeg`, `fecci-2025-seguidor-solar-arduino-equipe-orientadora.jpeg`, `fecci-2025-seguidor-solar-arduino-equipe-premiacao-paisagem.jpeg`, `fecci-2025-seguidor-solar-arduino-equipe-premiacao-retrato.jpeg`, `img-ESTUDO-DE-BIOPLÁSTICO-DESAFIO-DE-INICIAÇÃO-CIENTÍFICA-NO-ENSINO-MÉDIO.png`, `img-A-VIABILIDADE-DOS-MINIFOGUETES-COMO-RECURSO-PARA-USO-EM-REFLORESTAMENTO-DE-ÁREAS-DEGRADADAS.png`, `img-os-minifoguetes-como-recurso-de-aprendizagem-do-método-científico-no-plano-de-estudo-pesquisa-no-setor-aeroespacial.png`, `img-a-percepção-das-participantes-do-programa-futuras-cientistas-pesquisa-no-setor-aeroespacial-UFPR-setor-Palotina-nos-anos-de-2023,-2024-e-2025.png`, `img-bioplástico-utilizando-a-fibra-de-bananeira.png` e `img-a-utilização-de-minifoguetes-de-baixo-custo-para-reflorestamento-avanços-e-desafios.png`.
- As imagens dos Clubes de Ciências e da página de RPG foram revisadas; não foi encontrada outra fotografia de rosto identificável que exigisse edição. As originais das 16 imagens substituídas foram guardadas temporariamente em `%LOCALAPPDATA%\Temp\faces-original-backup`.
- Validação: `node ferramentas/validar-site.js` passou (26 páginas, 81 fotos, links e registros locais conferidos) e `git diff --check` passou. As dimensões das 16 imagens foram comparadas antes da atualização. As máscaras foram revisadas visualmente; validação renderizada completa em navegador/dispositivos permanece pendente.
- Arquivos de código alterados: `index.html`, `style.css`, `sitemap.xml`, `projetos/programas-educacionais.html`, `projetos/programas-educacionais.css` e este checkpoint; mais as 16 fotografias listadas acima.

## Revisão das máscaras e apresentação dos Programas Educacionais — 27 de novembro de 2026

- Após observação de que alguns rostos permaneciam parcialmente visíveis, revisadas novamente as 16 fotografias de premiações, partindo das cópias originais guardadas em `%LOCALAPPDATA%\Temp\faces-original-backup`. Ajustados os limites de algumas seleções e reforçada a pixelização, sem alterar dimensões ou caminhos dos arquivos. A conferência visual adicional corrigiu especialmente rostos nas fotos verticais do EREBIO e na imagem de minifoguetes.
- Na Home, o acesso aos programas foi reformulado como card de destaque no padrão visual do card da Biblioteca, com imagem, legenda, apresentação curta e botão para a página dedicada.
- Na página de Programas Educacionais, a hero agora ocupa a altura inteira da tela (`100svh`), com o título centralizado e sem chamadas de texto acima ou abaixo dele. A navegação superior foi preservada.
- A pedido do usuário, substituída a fotografia do card por um ícone de livro/leitura com acabamento alinhado à paleta visual do site. O link de navegação passou a exibir “Voltar” e aponta para `#programas-educacionais` na Home, levando diretamente ao card.
- Ativado bloqueio temporário da proteção global de seleção/cópia somente em `premiacoes.html`, para permitir que o usuário copie os textos e indique os trechos a revisar. Atualizado o cache de `comum.js` nessa página; a proteção continua ativa nas demais.
- Corrigido o primeiro escopo da exceção, que havia retornado cedo demais da rotina compartilhada e impedido as animações de revelação de inicializar em Premiações. A exceção agora envolve só os listeners de cópia/seleção; o restante de `comum.js` continua executando. Atualizado novamente o cache da página para carregar a correção.
- A seleção ainda estava bloqueada pelo `user-select: none !important` universal de `style.css`. Sobrescrita essa regra apenas no conteúdo principal de Premiações, com cache de `premiacoes.css` atualizado.
- A pedido do usuário, as 16 fotos foram reprocessadas novamente desde as cópias sem edição, sem acumular os borrões anteriores. A referência atual é a última foto de FECCI 2026 na galeria (`WhatsApp Image 2026-11-12 at 17.50.47.jpeg`): pixelização GEGL em blocos de 18 px nas fotos JPEG e tamanhos proporcionais nas imagens PNG pequenas, com seleção ajustada por rosto.
- Os cards da Biblioteca e de Programas Educacionais passaram a usar altura natural compacta, com as duas metades preenchendo de ponta a ponta o card. Removido o mínimo de `100svh` que aumentava o card da Biblioteca; reduzidos os mínimos das imagens e dos painéis, inclusive nos breakpoints de telas grandes e celulares. Cache de `style.css` atualizado.
- Validações: `node ferramentas/validar-site.js` passou (26 páginas, 81 fotos e caminhos locais conferidos); `git diff --check` passou; as dimensões das 16 imagens revisadas foram comparadas com os originais e permaneceram iguais.

## Referência para futuras edições de rostos — 27 de novembro de 2026

- Ferramenta usada nas edições anteriores: GIMP 3.2.4. O efeito foi aplicado com GEGL Pixelize, em seleções individuais sobre cada rosto identificável; não pixelizar a foto inteira.
- Referência visual escolhida pelo usuário: a fotografia FECCI 2026 `premiacoes/imagens/WhatsApp Image 2026-11-12 at 17.50.47.jpeg` (Feira de Cultura Científica Paraná Faz Ciência). Usar a pixelização localizada dessa foto como padrão visual para futuras imagens: blocos de 18 px, cobrindo cada rosto por inteiro e preservando o restante da fotografia.
- Nas edições anteriores, o parâmetro foi de 18 px nas fotos JPEG. Para PNGs pequenos, foram usados blocos menores proporcionais à resolução: 12 px nos PNGs 737×328 e 556×405; 10 px no PNG 192×362; 9 px no PNG 173×383; 8 px no PNG 187×232; e 18 px no PNG 478×388. Manter essa adaptação proporcional se esses arquivos voltarem a ser editados.
- Preservar enquadramento, dimensões, resolução e caminhos dos arquivos; ajustar a seleção individualmente a cada rosto e conferir visualmente se nenhuma parte identificável ficou descoberta. Não aplicar o efeito a certificados, troféus, materiais ou ao restante da cena.
- Estado atual: em 27/11/2026, as 16 imagens de premiações foram restauradas dos originais sem desfoque, conforme pedido posterior do usuário. O método e a referência acima ficam registrados para uma futura edição quando solicitada; não significam que as imagens estejam atualmente pixelizadas.

## Domínio Vercel e trabalhos dos alunos — 30 de novembro de 2026

- Alinhados ao domínio `https://sitedoeuzebio.vercel.app/` os metadados `canonical`, `og:url`, `og:image` e `twitter:image` de todas as páginas que ainda usavam `rafaelcarvalho-m.github.io/SITEDOEUZEBIO`. `robots.txt` e os 24 endereços publicados em `sitemap.xml` também foram atualizados; as datas `lastmod` passaram para 30/11/2026. O remoto Git permanece no GitHub como origem do código.
- Em Premiações, removida a exceção temporária de cópia e seleção. `comum.js` volta a bloquear cópia, recorte, seleção e atalhos nas páginas, inclusive em Premiações; removida a sobrescrita de `user-select` em `premiacoes.css`.
- Criada a categoria de filtro “Trabalhos dos alunos”. O manifesto “Bullying e a falta de respeito nas escolas” foi cadastrado como trabalho do Projeto Integrado de Literatura e Sociedade, com as disciplinas de Filosofia, Literatura e Sociologia e as professoras Katia, Maria Rosa e Regina. O PDF é aberto pelo botão “Ler o manifesto (PDF)”. Como não foi informado o ano da atividade, ele não foi inventado e o filtro de ano não ganhou uma opção indevida.
- Centralizados os rótulos de pesquisa e filtros em Premiações e aumentados os espaços verticais entre a busca, Categoria e Ano. Atualizados os parâmetros de cache dos arquivos da página.
- Criado `premiacoes/trabalhos-realizados/LEIA-ME.md` com instruções para cadastrar futuros documentos sem atribuir ano ou autoria não confirmados. O guia de manutenção agora informa que o domínio público é Vercel e que o GitHub permanece como repositório do código.
- Arquivos afetados: metadados de 26 páginas HTML, `robots.txt`, `sitemap.xml`, `comum.js`, `premiacoes.html`, `premiacoes.css`, `premiacoes.js`, `dados/premiacoes.js`, `GUIA_DE_MANUTENCAO.md`, este checkpoint e a pasta `premiacoes/trabalhos-realizados/` (PDF e instruções).
- Publicação Vercel: o commit `270ec12` foi enviado à branch `main` do GitHub. As consultas ao domínio público retornaram HTTP 200 para Home, Premiações, `robots.txt` e o PDF, confirmando que a publicação e o novo arquivo estão acessíveis. O repositório não contém configuração local do Vercel; o deploy é acionado pela conexão do projeto com a branch `main`.

## Pré-visualização incorporada do manifesto — 30 de novembro de 2026

- A pedido do usuário, a entrada do manifesto em Premiações agora segue o padrão de PPP/RE e do Calendário Escolar: pré-visualização do PDF na própria página, botão para abrir em nova guia e botão para baixar.
- O iframe recebe título acessível com o nome do trabalho, carrega sob demanda e mantém o nome original do arquivo na ação de download. A prévia ocupa toda a largura do cartão e tem altura responsiva.
- Atualizados os estilos dos controles e a versão de cache de `premiacoes.css` e `premiacoes.js`. O guia da pasta de trabalhos também descreve a pré-visualização e as duas ações.
- Arquivos alterados: `premiacoes.js`, `premiacoes.css`, `premiacoes.html`, `dados/premiacoes.js`, `premiacoes/trabalhos-realizados/LEIA-ME.md` e este checkpoint.
- Estado da publicação: o commit `5972504` foi enviado à branch `main`. A página publicada no Vercel já carrega o CSS e o JavaScript atualizados com o iframe e as ações “Abrir em nova aba” e “Baixar PDF”.

## Largura da prévia do manifesto — 30 de novembro de 2026

- A pedido do usuário, a prévia incorporada do PDF foi limitada a 640 px e centralizada dentro do cartão, aproximando-se da largura dos cartões do PPP e do RE. Em telas menores, a largura continua fluida.
- Atualizada a versão de cache de `premiacoes.css` em `premiacoes.html`. Arquivos alterados: `premiacoes.css`, `premiacoes.html` e este checkpoint.

## Controles do PDF abaixo da prévia — 30 de novembro de 2026

- A pedido do usuário, os controles “Abrir em nova aba” e “Baixar PDF” foram movidos para depois do iframe e alinhados lado a lado, centralizados em relação à prévia. Em telas estreitas, podem quebrar linha quando necessário.
- Atualizadas as versões de cache de `premiacoes.css` e `premiacoes.js` em `premiacoes.html`.

## Redução do espaço entre PDF e controles — 30 de novembro de 2026

- Reduzido para 8 px o espaço vertical do cartão do manifesto e removida a margem adicional dos botões. Eles permanecem centralizados e lado a lado logo abaixo do visualizador.
- Atualizada a versão de cache da folha `premiacoes.css` em `premiacoes.html`.

## Borda e hover do botão de abertura do PDF — 30 de novembro de 2026

- O botão “Abrir em nova aba” passou a usar a mesma classe contornada do botão “Baixar PDF”, compartilhando a borda visível e o hover laranja.
- Atualizada a versão de cache de `premiacoes.js` em `premiacoes.html`.

## Auditoria profissional da landing page — 1º de dezembro de 2026

### Início e inventário

- Lidos `CHECKPOINT-CONTINUIDADE.md` e `GUIA_DE_MANUTENCAO.md` antes de qualquer edição de código. O guia recomenda rodar `node ferramentas/validar-site.js` e revisar a Home em desktop e celular.
- O repositório estava limpo em `main...origin/main` (`git status --short --branch`), portanto não havia alterações locais prévias para preservar. O Git exige marcar o diretório como `safe.directory`; a consulta foi feita somente nesta chamada, sem alterar a configuração global.
- A landing page é `index.html`; usa `style.css`, `script.js`, `comum.js`, `calendario.js`, dados de eventos/galeria/calendário e imagens em `imgs-home-index/`. O projeto é estático, sem build.
- A tentativa de consultar `https://sitedoeuzebio.vercel.app/` pela ferramenta web retornou “URL is not accessible via this tool”. A inspeção visual publicada fica pendente de ferramenta de navegação acessível.
- Auditoria em andamento; até este registro, nenhum HTML/CSS/JS da página foi alterado. Próxima etapa: examinar composição, breakpoints, semântica, recursos e validação local antes de decidir correções.

### Diagnóstico visual e correções planejadas

- Edge headless permitiu capturar a dobra inicial antes da alteração em 360×800, 390×844, 768×1024, 1024×768, 1366×768 e 1440×900. As capturas confirmaram corte horizontal do título “Euzébio da Mota” nos dois celulares; tablet e desktops mantêm o título dentro da largura.
- A busca inicial sugeriu regras repetidas por causa de trechos de saída sobrepostos; a leitura dos blocos completos confirmou que `.card-grid` tem apenas um `gap` e que os dois breakpoints de 800 px atendem a componentes diferentes. Não será feita limpeza sem necessidade.
- Na Home, regras acrescentadas ao final de `style.css` estendem os banners de Ensino/Projetos a `100svh`, além de fixarem o mínimo de cada seção principal em quase uma tela cheia. A seção de Programas também impõe `100svh` a um único card; Premiações fixa 58svh. O resultado uniformiza seções com conteúdos distintos e cria altura vazia; a solicitação atual favorece altura natural com respiro variável.
- Aparência geral preserva fotografia real da escola, paleta institucional, fontes e conteúdo. As caixas/cards têm função de navegação ou agrupamento; não há evidência para redesenho amplo ou remoção de conteúdo. Recursos responsivos de imagens (`srcset`/`sizes`), skip link, foco, `prefers-reduced-motion`, navegação móvel e abas do Tour já existem e serão preservados.
- Correções planejadas: ajustar o tamanho do título só até 480 px; na Home, trocar os mínimos artificiais por altura natural com padding proporcional, manter o hero principal em tela cheia e dar altura moderada (proporcional à viewport) aos dois banners fotográficos. O alinhamento do título será movido do atributo `style` para a regra CSS do componente.
- Estado pré-correção: validador passou (26 páginas, 81 fotos, links/dados locais); `node --check` passou para `script.js`, `comum.js` e `calendario.js`; `git diff --check` passou. Os seis screenshots de viewport foram capturados em Edge headless; a revisão visual identificou o corte descrito acima.

### Implementação

- `style.css`: centralização do hero movida para o componente; título menor e com entrelinha mais curta até 480 px; seções principais da Home deixam de impor mínimo de quase uma viewport em telas acima de 600 px; banners de Ensino/Projetos passam a uma altura responsiva de 340–560 px; seção de Premiações passa a altura natural; bloco de Programas ganha padding proporcional em vez de `100svh`.
- `index.html`: removido o estilo inline de alinhamento do hero e atualizado o parâmetro de cache de `style.css`.
- A tipografia do hero também foi definida no breakpoint até 800 px: as capturas em 360/390 px foram produzidas pelo Edge em escala que não acionou o limite de 480 px, apesar da largura física solicitada. O limite mais amplo cobre celulares e tablets estreitos.

### Validação e estado final

- Após as alterações: `node ferramentas/validar-site.js` passou (26 páginas; 1 evento cadastrado; 81 fotos; calendário 2026; links e dados locais conferidos). `node --check` passou em `script.js`, `comum.js` e `calendario.js`. `git diff --check` passou, com apenas avisos de conversão LF/CRLF do repositório.
- A análise estrutural de chaves de `style.css` encontrou 569 aberturas e 569 fechamentos. Não foi possível rodar `Prettier`: o shim `npx.ps1` foi bloqueado pela política de execução do PowerShell e `npx.cmd` não concluiu no tempo disponível; não houve alterações por essa tentativa.
- Edge capturou a dobra inicial nas seis resoluções antes da edição e confirmou visualmente o defeito no hero móvel. Depois da edição, novas chamadas encaminharam a sessão ao processo Edge já aberto, mantiveram a captura antiga ou falharam sem arquivo; portanto não foi possível confirmar visualmente a captura final nem testar cliques/teclado nessa execução. O CSS final mantém regras específicas para cada breakpoint; conferir a renderização final em navegador continua pendente.
- A ferramenta web não abriu a versão publicada em `https://sitedoeuzebio.vercel.app/`. A versão online não foi comparada nesta sessão. Nenhuma publicação foi feita.
- Arquivos modificados nesta auditoria: `index.html`, `style.css` e `CHECKPOINT-CONTINUIDADE.md`. Sem pendências de código identificadas pela validação local; pendem apenas a nova inspeção visual/interativa em navegador funcional e a consulta ao Vercel.
