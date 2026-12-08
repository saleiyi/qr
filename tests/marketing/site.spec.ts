import { test, expect } from '@playwright/test';
import { products } from '../../src/marketing/products';
import { guides } from '../../src/marketing/guides';
import { glossary } from '../../src/marketing/glossary';
const pages = [...products, ...guides, ...glossary];
test('all content is delivered in HTML with unique metadata, images, diagrams and working internal links', async ({
  request,
}) => {
  const titles = new Set();
  for (const page of pages) {
    const response = await request.get(page.path);
    expect(response.status(), page.path).toBe(200);
    const html = await response.text();
    expect(html).toContain(`<h1>${page.h1}</h1>`);
    expect(html).toContain(`<html lang="pt-BR">`);
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    expect(html).toContain(`href="https://tagronda.com${page.path}"`);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    expect(title).toMatch(/ \| Tagronda$/);
    expect(title!.length).toBeLessThanOrEqual(60);
    expect(titles.has(title), page.path).toBe(false);
    titles.add(title);
    expect(html).toContain('application/ld+json');
    expect(html).toContain('/marketing/images/');
    expect(html).toContain('<svg');
    expect(html).not.toContain('id="root"');
    for (const related of page.related) expect((await request.get(related)).status()).toBe(200);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(26);
  expect(sitemap).not.toContain('/app');
  expect((await request.get('/guia/')).status()).toBe(200);
  expect((await request.get('/guia/glossario/')).status()).toBe(200);
});
test('marketing has a real 404 while login, demo, equipment and private APIs remain routed', async ({
  page,
  request,
}) => {
  expect((await request.get('/does-not-exist-marketing-test')).status()).toBe(404);
  expect((await request.get('/precos')).status()).toBe(404);
  await page.goto('/login');
  await expect(page.getByRole('button', { name: 'Entrar', exact: true })).toBeVisible();
  await page.goto('/demo/app');
  await expect(page.getByRole('heading', { name: 'O que precisa de atenção hoje' })).toBeVisible();
  await page.goto('/a/marketing-protected-test');
  await expect(page).toHaveURL(/\/login\?returnTo=/);
  expect((await request.get('/api/workspace')).status()).toBe(401);
  const redirect = await request.get('/inspecao-de-extintores/', { maxRedirects: 0 });
  expect(redirect.status()).toBe(301);
  expect(redirect.headers().location).toContain('/sistema-de-gestao-de-extintores/');
});
test('no JavaScript is needed to read content and follow product links', async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: process.env.MARKETING_ORIGIN ?? 'http://127.0.0.1:8794',
  });
  try {
    const page = await context.newPage();
    await page.goto('/guia/defeito-funcional/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Defeito funcional');
    await expect(
      page
        .getByText('Como registrar uma ocorrência que outra pessoa consiga tratar', { exact: true })
        .last(),
    ).toBeVisible();
    await expect(page.locator('img').nth(1)).toBeVisible();
  } finally {
    await context.close();
  }
});
test('calculators and downloadable checklists work', async ({ page, request }) => {
  await page.goto('/guia/mttr/');
  await page.locator('[name="total"]').fill('15');
  await page.locator('[name="count"]').fill('5');
  await page.getByRole('button', { name: 'Calcular MTTR' }).click();
  await expect(page.locator('output')).toHaveText('3,00 horas de tempo médio');
  await page.goto('/guia/homem-hora/');
  await page.locator('[name="total"]').fill('4');
  await page.locator('[name="count"]').fill('3');
  await page.getByRole('button', { name: 'Calcular esforço' }).click();
  await expect(page.locator('output')).toHaveText('12,00 horas-pessoa');
  await page.goto('/checklist-de-inspecao/');
  await page.getByLabel('Equipamento', { exact: true }).fill('Bomba A');
  await page.locator('form select').first().selectOption('Conforme');
  await expect(page.locator('[data-progress]')).toHaveText('1 de 5 itens preenchidos');
  const downloaded = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Baixar minhas respostas' }).click();
  expect((await downloaded).suggestedFilename()).toBe('minhas-respostas-checklist.csv');
  for (const name of [
    'checklist-de-inspecao',
    'plano-de-manutencao-preventiva',
    'registro-de-defeitos',
  ]) {
    const response = await request.get(`/modelos/${name}.csv`);
    expect(response.status()).toBe(200);
    expect((await response.body()).length).toBeGreaterThan(100);
  }
});
test('phone and desktop views fit and navigation remains usable', async ({ page }, testInfo) => {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of [
      '/',
      '/checklist-de-inspecao/',
      '/guia/mttr/',
      '/guia/glossario/exatidao/',
      '/guia/',
    ]) {
      await page.goto(path);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        `${width} ${path}`,
      ).toBe(true);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  }
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await expect(page.getByRole('link', { name: 'Guias', exact: true }).first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await page.screenshot({ path: testInfo.outputPath('home-phone.png'), fullPage: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await page.screenshot({ path: testInfo.outputPath('home-desktop.png'), fullPage: true });
  await page.goto('/guia/mttr/');
  await page.screenshot({ path: testInfo.outputPath('guide-desktop.png'), fullPage: true });
});
