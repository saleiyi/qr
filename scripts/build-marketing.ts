import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { products } from '../src/marketing/products';
import { guides } from '../src/marketing/guides';
import { glossary } from '../src/marketing/glossary';
import type { MarketingPage, Diagram, ContentSection } from '../src/marketing/types';
import QRCode from 'qrcode';

const origin = 'https://tagronda.com';
const date = '2026-12-08';
const sampleQr = (
  await QRCode.toString(origin + '/demo/a/eq-001', {
    type: 'svg',
    width: 132,
    margin: 1,
    color: { dark: '#17324d', light: '#ffffff' },
  })
).replace('<svg ', '<svg role="img" aria-label="QR Code para a ficha de demonstração EQ-001" ');
const out = resolve('dist');
const e = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
const image = (p: MarketingPage) => `/marketing/images/${p.image}-editorial.webp`;
const indexPages: MarketingPage[] = [
  {
    path: '/guia/',
    kind: 'index',
    title: 'Guias de manutenção, inspeção e QR Code | Tagronda',
    description:
      'Guias práticos para organizar inspeções, checklists, manutenção preventiva e registros de equipamentos, com modelos e calculadoras.',
    h1: 'Guias para a rotina de manutenção',
    lead: 'Do primeiro checklist à leitura dos indicadores. Conceitos, exemplos e ferramentas para organizar o trabalho em campo.',
    image: 'inspection',
    diagram: 'workflow',
    sections: [],
    faqs: [],
    related: [],
  },
  {
    path: '/guia/glossario/',
    kind: 'index',
    title: 'Glossário de manutenção e equipamentos | Tagronda',
    description:
      'Consulte conceitos de confiabilidade, exatidão, disponibilidade, valor nominal e gestão de manutenção com exemplos e tabelas.',
    h1: 'Glossário de manutenção',
    lead: 'Definições que conectam a linguagem da equipe aos registros e às decisões da operação.',
    image: 'workbench',
    diagram: 'reliability',
    sections: [],
    faqs: [],
    related: [],
  },
];
export const pages = [...products, ...guides, ...glossary, ...indexPages].map((page) => {
  const branded = page.title.endsWith(' | Tagronda') ? page.title : `${page.title} | Tagronda`;
  return {...page, title: branded.length <= 60 ? branded : `${page.h1.split(':')[0]} | Tagronda`};
});
const byPath = new Map(pages.map((p) => [p.path, p]));
const link = (path: string, label?: string) =>
  `<a href="${e(path)}">${e(label ?? byPath.get(path)?.h1 ?? 'Ver guia')}</a>`;
const brand = `<a class="brand" href="/" aria-label="Tagronda, início"><img src="/favicon.svg" width="34" height="34" alt=""><span>Tagronda</span></a>`;
function header() {
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a><header class="site-header"><div class="container header-inner">${brand}<button class="menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="site-navigation" type="button">Menu</button><nav id="site-navigation" aria-label="Navegação principal"><details class="nav-products"><summary>Produto <span aria-hidden="true">⌄</span></summary><div class="nav-panel">${products
    .filter((p) => p.kind === 'product')
    .map((p) => link(p.path))
    .join(
      '',
    )}</div></details><a href="/manutencao-preventiva/">Manutenção preventiva</a><a href="/guia/">Guias</a><a href="/guia/glossario/">Glossário</a><a class="login-link" href="/login">Entrar</a><a class="button small" href="/demo/app">Ver demonstração</a></nav></div></header>`;
}
function footer() {
  return `<footer class="site-footer"><div class="container footer-grid"><div>${brand}<p>O equipamento identificado.<br>A inspeção registrada.<br>O histórico com a equipe.</p></div><div><h2>Produto</h2>${['/sistema-de-inspecao-de-equipamentos/', '/checklist-de-inspecao/', '/etiquetas-qr-para-equipamentos/', '/controle-de-ativos/'].map((p) => link(p)).join('')}</div><div><h2>Na prática</h2>${['/manutencao-preventiva/', '/gestao-de-equipamentos/', '/sistema-de-gestao-de-extintores/', '/guia/qr-code-na-manutencao/'].map((p) => link(p)).join('')}</div><div><h2>Recursos</h2>${['/guia/', '/guia/glossario/', '/guia/mttr/', '/guia/homem-hora/'].map((p) => link(p)).join('')}<a href="/modelos/checklist-de-inspecao.csv" download>Modelo de checklist em CSV</a></div></div><div class="container footer-bottom"><span>© ${date.slice(0, 4)} Tagronda</span><span>Equipamentos, inspeções e manutenção.</span><a href="/login">Acessar minha empresa</a></div></footer>`;
}
function cta() {
  return `<section class="cta-band"><div><h2>Leve a próxima inspeção até o equipamento.</h2><p>Conheça a ficha por QR Code, o checklist no celular e o histórico no painel.</p></div><div class="cta-actions"><a class="button light" href="/demo/app">Fazer uma inspeção na demonstração</a><a class="text-link" href="/login">Acessar com minha equipe</a></div></section>`;
}
function card(p: MarketingPage) {
  return `<a class="resource-card" href="${p.path}"><span class="card-type">${p.kind === 'glossary' ? 'Glossário' : p.kind === 'product' ? 'Produto' : 'Guia prático'}</span><h3>${e(p.h1)}</h3><p>${e(p.lead)}</p><span class="card-action">${p.kind === 'product' ? 'Conhecer o fluxo' : 'Ler conteúdo'} <span aria-hidden="true">↗</span></span></a>`;
}
function diagram(type: Diagram) {
  const labels: Record<Diagram, string[]> = {
    workflow: ['Identificar', 'Inspecionar', 'Registrar', 'Acompanhar'],
    calendar: ['Equipamento', 'Atividade', 'Responsável', 'Execução'],
    comparison: ['Condição', 'Observação', 'Avaliação', 'Próxima ação'],
    measurement: ['Grandeza', 'Instrumento', 'Referência', 'Resultado'],
    reliability: ['Função', 'Condições', 'Histórico', 'Decisão'],
    formula: ['Dados claros', 'Mesmo critério', 'Cálculo', 'Interpretação'],
  };
  const captions: Record<Diagram, string> = {
    workflow:
      'Do ativo físico ao histórico compartilhado: cada etapa mantém o equipamento como referência.',
    calendar: 'Um plano conecta o ativo, a tarefa, a pessoa responsável e a execução registrada.',
    comparison: 'Descreva a condição antes de interpretar e definir um encaminhamento.',
    measurement: 'O contexto da medição faz parte da informação, junto com o resultado.',
    reliability:
      'O histórico ajuda a interpretar o comportamento do ativo dentro de condições definidas.',
    formula:
      'Um indicador começa na qualidade dos dados e termina em uma interpretação com contexto.',
  };
  return `<figure class="process-figure"><div class="figure-heading">${type === 'formula' ? 'Da informação ao indicador' : 'Um processo conectado'}</div><svg viewBox="0 0 760 190" role="img" aria-label="${e(labels[type].join(', '))}"><path d="M100 76H660" fill="none" stroke="#B7CEC7" stroke-width="3"/>${labels[type].map((label, i) => `<g transform="translate(${i * 180 + 22},28)"><rect x="0" y="0" width="176" height="118" rx="16" fill="${i === 3 ? '#176B5B' : '#FFFFFF'}" stroke="#C9DBD6"/><circle cx="88" cy="35" r="14" fill="${i === 3 ? '#DFF3E8' : '#E8F2ED'}"/><path d="M81 35l5 5 10-11" stroke="#176B5B" stroke-width="2.5" fill="none"/><text x="88" y="83" text-anchor="middle" fill="${i === 3 ? '#FFFFFF' : '#17324D'}" font-size="16" font-family="Arial,sans-serif">${e(label)}</text></g>`).join('')}</svg><ol class="mobile-process">${labels[type].map((label) => `<li><span aria-hidden="true">✓</span>${e(label)}</li>`).join('')}</ol><figcaption>${captions[type]}</figcaption></figure>`;
}
const checklistItems = [
  ['Identificação', 'O código e a identificação estão legíveis?'],
  ['Local', 'O acesso ao ponto de verificação está livre?'],
  ['Condição externa', 'Há condição externa inadequada observável?'],
  ['Funcionamento', 'A condição observada atende ao critério definido?'],
  ['Encaminhamento', 'As ocorrências foram descritas para acompanhamento?'],
];
function tool(p: MarketingPage) {
  if (p.tool === 'checklist')
    return `<section class="tool" id="modelo"><div class="tool-heading"><div><span class="card-type">Modelo interativo</span><h2>Experimente um checklist de inspeção</h2></div><a class="button secondary small" href="/modelos/checklist-de-inspecao.csv" download>Baixar modelo CSV</a></div><p>Exemplo de inspeção visual geral. Adapte os critérios ao seu procedimento antes de usar na operação.</p><form data-checklist><div class="tool-fields"><label>Equipamento<input name="equipment" placeholder="Ex.: Bomba da unidade A" maxlength="120"></label><label>Responsável<input name="person" placeholder="Nome de quem executa" maxlength="100"></label></div><div class="table-scroll"><table><caption>Modelo de verificações para discussão com a equipe</caption><thead><tr><th scope="col">Item</th><th scope="col">Verificação</th><th scope="col">Resposta</th></tr></thead><tbody>${checklistItems.map(([name, q], i) => `<tr><th scope="row">${name}</th><td>${q}</td><td><select name="answer-${i}" aria-label="Resposta: ${q}"><option value="">Selecionar</option><option>Conforme</option><option>Não conforme</option><option>Não aplicável</option></select></td></tr>`).join('')}</tbody></table></div><label>Observações<textarea name="notes" rows="3" maxlength="1000" placeholder="Descreva as condições observadas e o encaminhamento."></textarea></label><div class="tool-footer"><p data-progress role="status">0 de 5 itens preenchidos</p><button type="button" class="button" data-export-checklist>Baixar minhas respostas</button></div></form><p class="tool-note">Este exemplo fica nesta página e não é enviado à empresa. Para compartilhar registros com a equipe, use o ambiente de trabalho do Tagronda.</p></section>`;
  if (p.tool === 'plan')
    return `<section class="tool" id="modelo"><div class="tool-heading"><div><span class="card-type">Modelo para adaptar</span><h2>Um plano com responsáveis e critérios</h2></div><a class="button secondary small" href="/modelos/plano-de-manutencao-preventiva.csv" download>Baixar plano CSV</a></div><div class="table-scroll"><table><caption>Exemplo ilustrativo de estrutura; defina atividades e intervalos para a sua operação.</caption><thead><tr><th scope="col">Equipamento</th><th scope="col">Atividade</th><th scope="col">Frequência</th><th scope="col">Registro esperado</th></tr></thead><tbody><tr><th scope="row">Bomba A</th><td>Verificação visual definida no procedimento</td><td>A definir</td><td>Resposta, observação e foto quando pertinente</td></tr><tr><th scope="row">Compressor B</th><td>Conferência de condição de operação</td><td>A definir</td><td>Leitura e referência do critério</td></tr><tr><th scope="row">Motor C</th><td>Atividade programada pela equipe</td><td>A definir</td><td>Responsável, data e resultado</td></tr></tbody></table></div><p class="tool-note">O modelo organiza o plano. As atividades, os intervalos e os critérios técnicos são definidos pela operação.</p></section>`;
  if (p.tool === 'mttr' || p.tool === 'hours') {
    const mt = p.tool === 'mttr';
    return `<section class="tool calculator" id="calculadora"><span class="card-type">Experimente o cálculo</span><h2>${mt ? 'Calculadora de MTTR' : 'Calculadora de horas-pessoa'}</h2><p>${mt ? 'Some os tempos dos reparos do mesmo recorte e informe a quantidade correspondente.' : 'Use este exemplo quando todas as pessoas participam pelo mesmo tempo.'}</p><form data-calculator="${p.tool}"><div class="tool-fields"><label>${mt ? 'Tempo total dos reparos (horas)' : 'Duração por pessoa (horas)'}<input name="total" type="number" min="0" step="any" value="${mt ? '9' : '3'}" required></label><label>${mt ? 'Quantidade de reparos' : 'Quantidade de pessoas'}<input name="count" type="number" min="1" step="1" value="${mt ? '3' : '2'}" required></label></div><button class="button" type="submit">Calcular ${mt ? 'MTTR' : 'esforço'}</button><output class="calculation-result" aria-live="polite">${mt ? '3,00 horas de tempo médio' : '6,00 horas-pessoa'}</output><p class="tool-note">${mt ? 'MTTR = soma dos tempos de reparo ÷ quantidade de reparos.' : 'Horas-pessoa = quantidade de pessoas × horas de participação.'} Resultado ilustrativo, calculado com os valores informados.</p></form></section>`;
  }
  return '';
}
function sectionHTML(s: ContentSection, i: number) {
  return `<section class="article-section" id="secao-${i}"><h2>${e(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${e(p)}</p>`).join('')}${s.bullets ? `<ul class="check-list">${s.bullets.map((b) => `<li>${e(b)}</li>`).join('')}</ul>` : ''}${s.table ? `<div class="table-scroll"><table><caption>${e(s.heading)}</caption><thead><tr>${s.table.headers.map((h) => `<th scope="col">${e(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((row) => `<tr>${row.map((v, j) => (j === 0 ? `<th scope="row">${e(v)}</th>` : `<td>${e(v)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>` : ''}</section>`;
}
function qrExample(p: MarketingPage) {
  return ['/etiquetas-qr-para-equipamentos/', '/guia/qr-code-na-manutencao/'].includes(p.path)
    ? `<figure class="qr-example"><div class="equipment-label"><div><span>Tagronda</span><strong>EQ-001</strong><small>Equipamento de demonstração</small></div>${sampleQr}</div><figcaption><strong>Uma etiqueta que abre a ficha.</strong><p>Este QR Code leva a um equipamento da demonstração. Leia com o celular ou abra o mesmo endereço pelo botão.</p><a class="button secondary small" href="/demo/a/eq-001">Abrir a ficha de exemplo</a></figcaption></figure>`
    : '';
}
function hero(p: MarketingPage) {
  const home = p.kind === 'home';
  return `<section class="hero ${home ? 'home-hero' : ''}"><div class="container hero-grid"><div class="hero-copy">${home ? '<p class="intro-label">Equipamentos, pessoas e histórico conectados.</p>' : `<nav class="breadcrumbs" aria-label="Caminho da página"><a href="/">Início</a><span aria-hidden="true">/</span>${p.kind === 'guide' || p.kind === 'glossary' ? '<a href="/guia/">Guias</a><span aria-hidden="true">/</span>' : ''}<span>${p.kind === 'glossary' ? 'Glossário' : p.kind === 'index' ? 'Recursos' : p.kind === 'product' ? 'Produto' : 'Guia prático'}</span></nav>`}<h1>${e(p.h1)}</h1><p class="hero-lead">${e(p.lead)}</p>${p.kind === 'home' || p.kind === 'product' ? `<div class="hero-actions"><a class="button" href="${p.tool == null ? '/demo/app' : '#modelo'}">${p.tool ? 'Explorar o modelo' : 'Experimentar a demonstração'}</a><a class="button secondary" href="/login">Acessar com minha equipe</a></div><p class="hero-note">No navegador do celular. Com identificação por QR Code.</p>` : `<p class="article-meta">Equipe Tagronda <span aria-hidden="true">/</span> Publicado em 8 de dezembro de 2026</p>`}</div><figure class="hero-media"><img src="${image(p)}" alt="${p.image === 'inspection' ? 'Ilustração editorial de técnico conferindo um equipamento com o celular em uma oficina' : 'Ilustração editorial de manutenção de motor e componentes em uma bancada organizada'}" width="1536" height="1024" fetchpriority="high">${home ? '<div class="sample-record"><span class="sample-label">Exemplo de registro</span><strong>Bomba da unidade A</strong><div><span>Inspeção visual</span><span class="status-pill">Registrada</span></div><a href="/demo/app">Explorar a demonstração</a></div>' : ''}<figcaption>Imagem ilustrativa gerada para o Tagronda.</figcaption></figure></div></section>`;
}
function faq(p: MarketingPage) {
  return p.faqs.length
    ? `<section class="faq-section"><h2>Perguntas frequentes</h2>${p.faqs.map(([q, a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</section>`
    : '';
}
function body(p: MarketingPage) {
  if (p.kind === 'index') {
    const listing = p.path === '/guia/' ? guides : glossary;
    return `${hero(p)}<main class="container collection" id="conteudo"><div class="section-heading"><h2>${p.path === '/guia/' ? 'Da rotina aos conceitos' : 'Conceitos para consultar'}</h2><p>${listing.length} conteúdos com exemplos para a manutenção.</p></div><div class="resource-grid">${listing.map(card).join('')}</div>${p.path === '/guia/' ? `<section class="index-glossary"><h2>Uma palavra gerou dúvida?</h2><p>Consulte o glossário e conecte os conceitos aos registros da operação.</p><a class="button secondary" href="/guia/glossario/">Explorar o glossário</a></section>` : ''}${cta()}</main>`;
  }
  const content = p.sections
    .map(
      (s, i) =>
        `${sectionHTML(s, i)}${i === 0 ? diagram(p.diagram) + qrExample(p) : ''}${i === 1 ? tool(p) : ''}`,
    )
    .join('');
  if (p.kind === 'home')
    return `${hero(p)}<main id="conteudo"><section class="container home-process" id="como-funciona"><div class="section-heading"><h2>O histórico começa no equipamento.</h2><p>Um fluxo do campo à gestão, com o mesmo ativo como referência.</p></div>${diagram(p.diagram)}<div class="home-editorial">${p.sections.slice(0, 2).map(sectionHTML).join('')}</div></section><section class="feature-band"><div class="container"><div class="section-heading"><h2>Uma base para a sua rotina.</h2><p>Cadastros, identificação e execução no mesmo contexto.</p></div><div class="resource-grid">${products
      .filter((q) => q.kind === 'product')
      .slice(0, 3)
      .map(card)
      .join(
        '',
      )}</div></div></section><div class="container home-tools">${tool(p)}<div class="home-editorial">${p.sections
      .slice(2)
      .map((s, i) => sectionHTML(s, i + 2))
      .join(
        '',
      )}</div><div class="demo-panel"><div><h2>Veja o fluxo com dados de exemplo.</h2><p>Abra o painel e passe pela ficha, pelo checklist e pelo histórico. A demonstração é separada dos registros da sua empresa.</p><a class="button" href="/demo/app">Abrir demonstração</a></div><div class="demo-board" aria-label="Exemplo ilustrativo do fluxo de inspeção"><div><span>Equipamento</span><strong>Bomba da unidade A</strong><small>Código EQ-001</small></div><div><span>Inspeção</span><strong>Verificação visual</strong><small>Responsável identificado</small></div><div><span>Histórico</span><strong>Registro com evidência</strong><small>Disponível para a equipe</small></div></div></div><div class="section-heading"><h2>Aprenda e coloque em prática.</h2><a href="/guia/">Todos os guias</a></div><div class="resource-grid">${[guides[1], guides[2], guides[0]].map(card).join('')}</div>${faq(p)}${cta()}</div></main>`;
  return `${hero(p)}<main class="container article-layout" id="conteudo"><aside class="article-nav"><span>Nesta página</span><nav aria-label="Conteúdo desta página">${p.sections.map((s, i) => `<a href="#secao-${i}">${e(s.heading)}</a>`).join('')}${p.tool ? `<a href="#${p.tool === 'mttr' || p.tool === 'hours' ? 'calculadora' : 'modelo'}">${p.tool === 'mttr' || p.tool === 'hours' ? 'Usar calculadora' : 'Usar o modelo'}</a>` : ''}<a href="#perguntas">Perguntas frequentes</a></nav><a class="button secondary small" href="/demo/app">Conhecer o Tagronda</a></aside><article class="article-body">${content}<div id="perguntas">${faq(p)}</div><section class="related"><h2>Continue a leitura</h2><div class="related-grid">${p.related
    .map((path) => {
      const q = byPath.get(path);
      if (!q) throw new Error(`Unknown internal link ${path}`);
      return card(q);
    })
    .join('')}</div></section>${cta()}</article></main>`;
}
function schema(p: MarketingPage) {
  const data: object[] = [
    {
      '@type': 'Organization',
      '@id': origin + '/#organization',
      name: 'Tagronda',
      url: origin + '/',
      logo: origin + '/favicon.svg',
    },
    {
      '@type': 'WebSite',
      '@id': origin + '/#website',
      name: 'Tagronda',
      url: origin + '/',
      inLanguage: 'pt-BR',
    },
  ];
  if (p.path !== '/')
    data.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: p.h1, item: origin + p.path },
      ],
    });
  if (p.kind === 'guide' || p.kind === 'glossary')
    data.push({
      '@type': 'Article',
      headline: p.h1,
      description: p.description,
      image: origin + image(p),
      mainEntityOfPage: origin + p.path,
      datePublished: date,
      dateModified: date,
      inLanguage: 'pt-BR',
      author: {
        '@type': 'Organization',
        name: 'Equipe Tagronda',
        '@id': origin + '/#organization',
      },
      publisher: { '@id': origin + '/#organization' },
    });
  if (p.kind === 'product' || p.kind === 'home')
    data.push({
      '@type': 'SoftwareApplication',
      name: 'Tagronda',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: origin + p.path,
      description: p.description,
    });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replaceAll(
    '<',
    '\\u003c',
  );
}
function document(p: MarketingPage) {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(p.title)}</title><meta name="description" content="${e(p.description)}"><link rel="canonical" href="${origin + p.path}"><meta name="theme-color" content="#132D40"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta property="og:type" content="${p.kind === 'guide' || p.kind === 'glossary' ? 'article' : 'website'}"><meta property="og:title" content="${e(p.title)}"><meta property="og:description" content="${e(p.description)}"><meta property="og:url" content="${origin + p.path}"><meta property="og:site_name" content="Tagronda"><meta property="og:locale" content="pt_BR"><meta property="og:image" content="${origin + image(p)}"><meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="/marketing/site.css"><script type="application/ld+json">${schema(p)}</script><script defer src="/marketing/site.js"></script></head><body>${header()}${body(p)}${footer()}</body></html>`;
}

await mkdir(out, { recursive: true });
for (const name of ['inspection', 'workbench'])
  await access(join(out, 'marketing/images', `${name}-editorial.webp`));
const app = await readFile(join(out, 'index.html'), 'utf8');
if (!app.includes('id="root"'))
  throw new Error(
    'Marketing build must follow a fresh Vite build, not an existing marketing build.',
  );
await mkdir(join(out, '_workspace'), { recursive: true });
await writeFile(
  join(out, '_workspace/index.html'),
  app.replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex,nofollow">'),
);
for (const page of pages) {
  const target = join(out, page.path === '/' ? '' : page.path.slice(1));
  await mkdir(target, { recursive: true });
  await writeFile(join(target, 'index.html'), document(page));
}
const nf: MarketingPage = {
  ...indexPages[0],
  title: 'Página não encontrada | Tagronda',
  h1: 'Esta página não foi encontrada',
  lead: 'Confira o endereço ou encontre o conteúdo no guia de manutenção.',
  sections: [],
  faqs: [],
  related: [],
};
await writeFile(
  join(out, '404.html'),
  document(nf)
    .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">')
    .replace(
      /<main[\s\S]*?<\/main>/,
      `<main id="conteudo" class="container not-found"><h2>Encontre um novo caminho</h2><a class="button" href="/">Voltar ao início</a><a class="button secondary" href="/guia/">Explorar os guias</a></main>`,
    ),
);
await writeFile(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${origin + p.path}</loc><lastmod>${date}</lastmod></url>`).join('')}</urlset>`,
);
await writeFile(
  join(out, '_redirects'),
  `/app /_workspace/ 200\n/app/* /_workspace/ 200\n/a/* /_workspace/ 200\n/login /_workspace/ 200\n/activate /_workspace/ 200\n/demo /_workspace/ 200\n/demo/* /_workspace/ 200\n/inspecao-de-extintores /sistema-de-gestao-de-extintores/ 301\n/inspecao-de-extintores/ /sistema-de-gestao-de-extintores/ 301\n/blog /guia/ 301\n/blog/ /guia/ 301\n`,
);
const models = join(out, 'modelos');
await mkdir(models, { recursive: true });
const csv = (rows: string[][]) =>
  '\uFEFF' +
  rows.map((r) => r.map((c) => '"' + c.replaceAll('"', '""') + '"').join(';')).join('\r\n');
await writeFile(
  join(models, 'checklist-de-inspecao.csv'),
  csv([
    ['Item', 'Verificação', 'Resposta', 'Observação'],
    ...checklistItems.map(([n, q]) => [n, q, '', '']),
  ]),
);
await writeFile(
  join(models, 'plano-de-manutencao-preventiva.csv'),
  csv([
    [
      'Código',
      'Equipamento',
      'Local',
      'Atividade',
      'Critério / referência',
      'Frequência',
      'Responsável',
      'Data prevista',
      'Data realizada',
      'Resultado',
    ],
    [
      'EQ-001',
      'Equipamento de exemplo',
      'Unidade A',
      'Atividade a definir',
      'Procedimento da operação',
      'A definir',
      '',
      '',
      '',
      '',
    ],
  ]),
);
await writeFile(
  join(models, 'registro-de-defeitos.csv'),
  csv([
    [
      'Equipamento',
      'Data',
      'Observação',
      'Condição de operação',
      'Critério',
      'Responsável',
      'Encaminhamento',
      'Resultado',
    ],
  ]),
);
console.log(
  `Marketing: ${pages.length} complete pt-BR pages, 3 CSV models, per-page metadata and sitemap. App shell preserved.`,
);
