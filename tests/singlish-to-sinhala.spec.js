import { test, expect } from '@playwright/test';

/* 🔹 Unicode-safe normalization (does NOT change Sinhala sentences) */
function normalizeText(text) {
  return text
    .normalize('NFKC')        // canonical Unicode normalization
    .replace(/\u200B/g, '')  // remove zero-width characters
    .replace(/\s+/g, ' ')    // normalize spaces
    .trim();
}

/* 🔹 Assertion helper */
async function waitForTranslation(page, sinhalaCard, expectedText, timeout = 10000) {
  await expect.poll(
    async () => {
      const actualText = await sinhalaCard.innerText();
      return normalizeText(actualText);
    },
    { timeout }
  ).toContain(normalizeText(expectedText));
}

/* 🔹 UI helper */
async function getElements(page) {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });

  const inputBox = page.locator('textarea').first();
  await inputBox.waitFor({ state: 'visible', timeout: 15000 });

  const sinhalaCard = page
    .locator('div')
    .filter({ hasText: /Sinhala|සිංහල/i })
    .first();

  await sinhalaCard.waitFor({ state: 'visible', timeout: 15000 });

  return { inputBox, sinhalaCard };
}

test.describe('Positive Functional Tests – Singlish to Sinhala', () => {

  test('Pos_Fun_0001 - Simple sentence', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('Mama sellam karanavaa');
    await waitForTranslation(page, sinhalaCard, 'මම සෙල්ලම් කරනවා');
  });

  test('Pos_Fun_0002 - Interrogative greeting', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('oyaa hodhin innavaadha?');
    await waitForTranslation(page, sinhalaCard, 'ඔයා හොදින් ඉන්නවාද?');
  });

  test('Pos_Fun_0003 - Imperative command', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('ooka karanna');
    await waitForTranslation(page, sinhalaCard, 'ඕක කරන්න ');
  });

  test('Pos_Fun_0004 - Present tense usage', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('api paadam karanavaa');
    await waitForTranslation(page, sinhalaCard, 'අපි පාඩම් කරනවා ');
  });

  test('Pos_Fun_0005 - Past tense', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('mama iiye gamanak giyaa.');
    await waitForTranslation(page, sinhalaCard, 'මම ඊයෙ ගමනක් ගියා.');
  });

  test('Pos_Fun_0006 - Future tense', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('heta api vaeda karamu');
    await waitForTranslation(page, sinhalaCard, 'හෙට අපි වැඩ කරමු');
  });

  test('Pos_Fun_0007 - Negative sentence form', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('mama ehema karanne naehae');
    await waitForTranslation(page, sinhalaCard, 'මම එහෙම කරන්නේ නැහැ');
  });

  test('Pos_Fun_0008 - Polite request', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('karunakaralaa mata udhavvak karanna puluvandha');
    await waitForTranslation(page, sinhalaCard, 'කරුනකරලා මට උදව්වක් කරන්න පුලුවන්ද ');
  });

  test('Pos_Fun_0009 - Informal phrasing', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('meeka balapan');
    await waitForTranslation(page, sinhalaCard, 'මේක බලපන්');
  });

  test('Pos_Fun_0010 - Common greeting', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('aayuboovan!');
    await waitForTranslation(page, sinhalaCard, 'ආයුබෝවන්');
  });

  test('Pos_Fun_0011 - Joined words', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('mama gedhara yanavaa');
    await waitForTranslation(page, sinhalaCard, 'මම ගෙදර යනවා ');
  });

  test('Pos_Fun_0012 - Repeated emphasis', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('ov ov oyaa hari');
    await waitForTranslation(page, sinhalaCard, 'ඔව් ඔව් ඔයා හරි');
  });

  test('Pos_Fun_0013 - Mixed English technical word', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('social media balanavaa');
    await waitForTranslation(page, sinhalaCard, 'social media බලනවා');
  });

  test('Pos_Fun_0014 - Place name', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('api nuvara yanavaa');
    await waitForTranslation(page, sinhalaCard, 'අපි නුවර යනවා');
  });

  test('Pos_Fun_0015 - Currency format', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('rupiyal 5000k gaththaa');
    await waitForTranslation(page, sinhalaCard, 'රුපියල් 5000ක් ගත්තා');
  });

  test('Pos_Fun_0016 - Time format', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('rae 10ta yamu');
    await waitForTranslation(page, sinhalaCard, 'රැ 10ට යමු');
  });

  test('Pos_Fun_0017 - Pronoun variation', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('api kamu.');
    await waitForTranslation(page, sinhalaCard, 'අපි කමු.');
  });

  test('Pos_Fun_0018 - Slang usage', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('ela machan');
    await waitForTranslation(page, sinhalaCard, 'එල මචන්');
  });

  test('Pos_Fun_0019 - Multi-line input', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('mama gedhara yanavaa oya enavadha?');
    await waitForTranslation(page, sinhalaCard, 'මම ගෙදර යනවා ඔයත් එනවාද??');
  });

  test('Pos_Fun_0020 - Conditional sentence', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('oya yanavaanam mama ennam');
    await waitForTranslation(page, sinhalaCard, 'ඔයා යනවානම් මම එන්නම්');
  });

  test('Pos_Fun_0021 - Ability statement', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('mata udhav karanna puluvan');
    await waitForTranslation(page, sinhalaCard, 'මට උදව් කරන්න පුලුවන්');
  });

  test('Pos_Fun_0022 - Informal response', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('hari,mama balannam');
    await waitForTranslation(page, sinhalaCard, 'හරි,මම බලන්නම්');
  });

  test('Pos_Fun_0023 - Request question', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('mata udhavu karanavadha?');
    await waitForTranslation(page, sinhalaCard, 'මට උදවු කරනවද?');
  });

  test('Pos_Fun_0024 - Long paragraph', async ({ page }) => {
    const { inputBox, sinhalaCard } = await getElements(page);
    await inputBox.fill('mee dhinavaladhi dhitvaa sulikunatuvath samaga minisun dhahasakagee nivasa vinasha vuni.ee heethuven minisunta jiivath viimata pava apahasu thathvayak pavathina namuth ekinekage sahayogaya sahithava naevatha rata thibuu thathvayatama godanaegiimata minisun vehesa dharayi.mee avasthaveedhi ekinekata udhav karamin katayuthu kiriima ithaa vaedhagathya.');
    await waitForTranslation(page, sinhalaCard, 'මේ දිනවලදි දිට්වා සුලිකුනටුවත් සමග මිනිසුන් දහසකගේ නිවස විනශ වුනි.ඒ හේතුවෙන් මිනිසුන්ට ජීවත් වීමට පව අපහසු තත්වයක් පවතින නමුත් එකිනෙකගෙ සහයොගය සහිතව නැවත රට තිබූ තත්වයටම ගොඩනැගීමට මිනිසුන් වෙහෙස දරයි.මේ අවස්තවේදි එකිනෙකට උදව් කරමින් කටයුතු කිරීම ඉතා වැදගත්ය.');
  });

});
