# Guia de publicação do portfólio de Cauai Capozzoli

**Referência** · Portfolio-Cauai-v4 · 20 de dezembro de 2026  
**Uso sugerido** · Mantenha este guia na raiz do repositório do site. Para iniciar um projeto, copie a ficha da seção 2. Para publicá-lo, siga as seções 3 a 6.

O visitante deve entender qual decisão o estudo ajuda a tomar, o que pode explorar e quais limites os dados impõem. A página apresenta o projeto. O dashboard permite explorar a pergunta. O README do repositório técnico explica como reproduzir a análise.

## 1. O que preservar na versão 4

| Elemento | Padrão |
| --- | --- |
| Marca | Bússola de `assets/bussola.svg` ao lado de Cauai Capozzoli em duas linhas. Usar o símbolo como favicon. |
| Navegação | Trajetória como início (`#about`), Projetos (`#projects`) e Dados (`#data`). Manter seletor PT/EN e links do rodapé. |
| Cores | Fundo escuro `#07131A`, cartão `#10212C`, texto claro `#FAFCF8`, destaque `#A6ED99` e fundo claro `#F6F6F0`. |
| Cartão | Texto à esquerda e prévia à direita. Em telas de até 760 px, texto acima da prévia. Reutilizar as classes de `assets/site.css`. |
| Idiomas | Português brasileiro e inglês no site. Informar no cartão se o dashboard estiver disponível em um único idioma. |
| Publicação | Site estático no GitHub Pages. Processamento local e exportação dos arquivos públicos antes da publicação. |

Atualize **Trajetória** quando houver mudança profissional relevante. Cada novo estudo entra em **Projetos**. Uma base reutilizável e autorizada para distribuição também pode entrar em **Dados**.

## 2. Ficha para iniciar cada projeto

Copie o bloco abaixo para o planejamento do projeto. Use um identificador estável e um nome de pasta curto, em minúsculas, sem espaços ou acentos. P01 já identifica Margem da Safra. P02 é o próximo código sugerido.

```markdown
# PXX — [Nome público]

- Pasta em projects/ — [nome-curto]
- Status PT / EN — [Em desenvolvimento / In development]
- Público e decisão — [quem decide o quê]
- Pergunta PT — [...]
- Question EN — [...]
- Resumo PT — [o que comparar, variáveis e ação disponível]
- Summary EN — [...]
- Nota PT / EN — [idioma do painel, dados reais ou simulados e limitações]
- Recorte — [geografia, período, frequência e unidade de cada observação]
- Fontes — [instituição, série, URL, data de acesso e permissão de uso]
- Indicadores — [nome, fórmula, unidade e regra para valores ausentes]
- Validação — [referência, teste e resultado esperado]
- Dashboard — [caminho relativo ou URL pública]
- Prévia — [iframe local ou imagem]
- Repositório técnico — [URL pública quando disponível]
- Base para o catálogo — [arquivo, documentação e condições de uso, se aplicável]
- Última atualização — [AAAA-MM-DD]
```

### Como escrever o cartão

Abra com uma pergunta que o painel permita investigar. Em seguida, use uma ou duas frases para indicar o recorte e orientar a primeira interação. Reserve a descrição da tecnologia para o README. Use apenas um status compatível com o material disponível.

| Status sugerido | Quando usar |
| --- | --- |
| Em desenvolvimento / In development | Existe uma demonstração ou um resultado parcial com limites identificados. |
| Publicado / Published | O material foi validado e os links públicos funcionam. |
| Arquivado / Archived | O estudo permanece disponível como referência histórica. Indique a última atualização. |

### Referência preenchida — P01 · Margem da Safra

**Pergunta** · Uma colheita maior sempre traz mais lucro?  
**Question** · Does a larger harvest always mean higher profits?

**Resumo** · Compare 12 praças brasileiras de soja. Explore como preço, produtividade e custo por hectare alteram a margem e teste se esperar três meses para vender compensaria o custo de armazenagem.

**Summary** · Compare 12 Brazilian soybean markets. Explore how prices, yields and costs per hectare affect margins and test whether waiting three months to sell would cover storage costs.

**Nota** · Demonstração em português · Dados fictícios / Portuguese demo · Simulated data

A versão 4 apresenta o P01 em desenvolvimento. As 12 praças fazem parte da demonstração. Antes de substituir a nota por uma declaração de dados reais, confirme cobertura, unidades, fontes e cálculos.

## 3. Adicionar um projeto ao site

1. Crie `projects/nome-curto/index.html` e coloque os recursos exclusivos do dashboard nessa pasta. Para o favicon, use `../../assets/bussola.svg`.
2. No `index.html` da raiz, localize `<main id=projects hidden>`. Insira o novo cartão depois do último cartão e antes do fechamento da seção. Preserve o P01.
3. Substitua os campos entre colchetes, o código e os dois caminhos do exemplo. Em `data-t`, separe PT e EN por uma única barra vertical. O script substitui o conteúdo por texto simples. Mantenha links e elementos internos fora desse atributo.
4. Se o número no cabeçalho “Portfólio / 01” representar o total de cartões, ajuste as duas versões para 02 ao incluir o segundo. Esse valor é manual.

```html
<div class="card">
  <div>
    <small data-t="P02   /   Em desenvolvimento|P02   /   In development"></small>
    <h3>[Nome público]</h3>
    <h4 data-t="[Pergunta em português?]|[Question in English?]"></h4>
    <p data-t="[Resumo PT]|[Summary EN]"></p>
    <p class="note" data-t="[Nota PT]|[Note EN]"></p>
    <a class="cta" target="_blank" rel="noopener"
       href="projects/nome-curto/index.html"
       data-t="Abrir dashboard ↗|Open dashboard ↗"></a>
    <!-- Inserir aqui o link do repositório quando estiver público. -->
  </div>
  <div class="demo">
    <iframe loading="lazy" tabindex="-1" aria-hidden="true"
            src="projects/nome-curto/index.html" title="[Nome público]"></iframe>
  </div>
</div>
```

**Repositório por projeto.** Na v4, `projectRepo` em `assets/site.js` controla somente o elemento `id="repo"` do P01. Preserve esse identificador único. Para os próximos projetos, insira o link abaixo no cartão correspondente depois de substituir a URL.

```html
<a target="_blank" rel="noopener"
   href="https://github.com/cauai-capozzoli/NOME-DO-REPOSITORIO"
   data-t="Código no GitHub ↗|Code on GitHub ↗"></a>
```

**Sem dashboard disponível.** Remova o botão e substitua todo o bloco `.demo` por uma imagem de prévia, como `<img src="projects/nome-curto/previa.webp" alt="">` quando ela for decorativa. Se o painel externo bloquear incorporação, use a imagem e mantenha o botão para a URL pública. A prévia da v4 não recebe cliques.

**Espaçamento.** Se os cartões ficarem encostados, acrescente uma vez a regra abaixo ao final de `assets/site.css`.

```css
#projects .card + .card { margin-top: 24px; }
```

## 4. Publicar uma base em Dados

Guarde o arquivo público em `data/`. Documente origem, cobertura, unidade, atualização, metodologia, dicionário de campos e condições de uso. Se a redistribuição não estiver autorizada, ofereça a referência da fonte e omita o download.

Em `assets/site.js`, acrescente um objeto dentro do array `datasets` existente. Exemplo ilustrativo para uma série já validada, com os campos a substituir antes de publicar.

```js
{
  pt: "Preços da soja por praça",
  en: "Soybean prices by market",
  url: "data/precos-soja.csv",
  info: "[Fonte / Source] · [Período / Period] · R$/60 kg · [AAAA-MM-DD]"
}
```

A v4 traduz o título e mostra o mesmo campo `info` nos dois idiomas. Use uma nota bilíngue ou unidades e datas universais. Na primeira publicação, atualize também os textos estáticos de `#data`, inclusive “Em preparação” e “Ainda não há arquivos para baixar”. Inclua o link para a documentação da série.

## 5. Documentar o repositório técnico

O README de cada projeto deve permitir que outra pessoa reproduza pelo menos um resultado. Inclua a pergunta, links públicos, fontes, granularidade, preparação dos dados, fórmulas, instruções de execução local, testes, limitações e data da atualização. Diferencie resultados observados de simulações.

Por exemplo, se o preço estiver em R$/saca e a produtividade em sacas/ha, a receita em R$/ha será o produto dos dois. Com preço de R$ 100/saca e produtividade de 50 sacas/ha, o resultado esperado é R$ 5.000/ha. Use esse caso sintético como teste e identifique quais custos entram na margem.

## 6. Checklist de publicação e atualização

- [ ] Conferi código, status, pergunta, resumo e nota nos dois idiomas.
- [ ] Validei fontes, unidades, datas e ao menos um cálculo com resultado conhecido.
- [ ] Retirei credenciais, dados pessoais, arquivos internos e caminhos locais.
- [ ] Verifiquei se os caminhos relativos respeitam maiúsculas e minúsculas.
- [ ] Na raiz do site, executei `python -m http.server 8000` e abri `http://localhost:8000/#projects`.
- [ ] Testei Trajetória, Projetos, Dados, PT/EN e retorno ao início pela bússola.
- [ ] Conferi o cabeçalho e os cartões em celular e computador, inclusive em inglês.
- [ ] Abri o dashboard pelo botão e verifiquei os links e downloads disponíveis sem login.
- [ ] Revisei as alterações, registrei a versão no Git e enviei à origem configurada para o GitHub Pages.
- [ ] Após a publicação, repeti os testes de links na URL pública e registrei a data da revisão.

Ao atualizar um estudo, mantenha o código e a URL sempre que possível. Registre no README qualquer mudança de fonte ou fórmula que afete a comparação com versões anteriores.
