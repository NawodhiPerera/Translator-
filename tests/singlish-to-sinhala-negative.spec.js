import { test, expect } from '@playwright/test';

/* Helper to get UI elements */
async function getElements(page) {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });

  const inputBox = page.locator('textarea').first();
  await inputBox.waitFor({ state: 'visible', timeout: 15000 });

  const sinhalaCard = page.locator('div').filter({ hasText: /Sinhala|සිංහල/i }).first();
  await sinhalaCard.waitFor({ state: 'visible', timeout: 15000 });

  return { inputBox, sinhalaCard };
}

test.describe('Negative Functional Tests – Singlish to Sinhala', () => {

  test('Neg_Fun_0001 - Empty input', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('හිස්තැන');
  });

  test('Neg_Fun_0002 - Numbers only', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('12');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('දොලහ');
  });

  test('Neg_Fun_0003 - Special characters', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('@#$%^&*');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('සංකේත');
  });

  test('Neg_Fun_0004 - Tamil input', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('வணக்கம்');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('අයුබෝවන');
  });

  test('Neg_Fun_0005 - Hindi input', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('नमस्ते');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('අයුබෝවන');
  });

  test('Neg_Fun_0006 - English paragraph', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('This is a normal English sentence.');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('මෙය සමාන්‍ය වාක්‍යකි');
  });

  test('Neg_Fun_0007 - SQL injection attempt', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('SELECT * FROM users;');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('සියලුම පරිශීලකයන්');
  });

  test('Neg_Fun_0008 - HTML input', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('<h1>Hello</h1>');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('හෙලෝ');
  });

  test('Neg_Fun_0009 - Emojis only', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('🔥');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('ගින්දර');
  });

  test('Neg_Fun_0010 - Whitespaces only', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('     ');
    await page.waitForTimeout(2000);
    await expect(sinhalaCard).not.toContainText('දිග හිස්තැන ');
  });

});