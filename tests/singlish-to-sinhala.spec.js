const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForSelector('textarea');
});

// Helper function
async function getIO(page) {
  const inputBox = page.locator('textarea').nth(0);   // Singlish input
  const outputBox = page.locator('textarea').nth(1);  // Sinhala output
  return { inputBox, outputBox };
}

/* =========================
   POSITIVE FUNCTIONAL TESTS
   ========================= */

test('Pos_Fun_0001 - Greeting question', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('oyaata kohomadha?');
  await expect(outputBox).toHaveValue(/ඔයාට/);
});

test('Pos_Fun_0002 - Simple present sentence', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('mama gedhara yanavaa.');
  await expect(outputBox).toHaveValue(/ගෙදර|ගෙදරට/);
});

test('Pos_Fun_0003 - Compound sentence', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('api kaeema kanna yanavaa saha passe film ekak balanavaa.');
  await expect(outputBox).toHaveValue(/කෑම/);
});

test('Pos_Fun_0004 - Conditional sentence', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('oya enavaanam mama balan innavaa.');
  await expect(outputBox).toHaveValue(/එනවානම්/);
});

test('Pos_Fun_0005 - Imperative command', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('issarahata yanna.');
  await expect(outputBox).toHaveValue(/යන්න/);
});

test('Pos_Fun_0006 - Future tense', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('api heta enavaa.');
  await expect(outputBox).toHaveValue(/හෙට/);
});

test('Pos_Fun_0007 - Negative sentence', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('mama ehema karanne naehae.');
  await expect(outputBox).toHaveValue(/නෑ/);
});

test('Pos_Fun_0008 - Greeting phrase', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('aayuboovan!');
  await expect(outputBox).toHaveValue(/ආයුබෝවන්/);
});

test('Pos_Fun_0009 - Polite request', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('karuNaakaralaa mata udhavvak karanna puLuvandha?');
  await expect(outputBox).toHaveValue(/කරුණාකර/);
});

test('Pos_Fun_0010 - Informal speech', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('ehema karapan.');
  await expect(outputBox).toHaveValue(/කර/);
});

test('Pos_Fun_0011 - Daily expression', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('mata nidhimathayi.');
  await expect(outputBox).toHaveValue(/නිදි/);
});

test('Pos_Fun_0012 - Phrase pattern', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('kaeema kanna.');
  await expect(outputBox).toHaveValue(/කෑම/);
});

test('Pos_Fun_0013 - Proper spacing', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('heta api yanavaa.');
  await expect(outputBox).toHaveValue(/හෙට/);
});

test('Pos_Fun_0014 - Repetition emphasis', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('hari hari lassanai.');
  await expect(outputBox).toHaveValue(/හරි/);
});

test('Pos_Fun_0015 - Past tense', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('mama iiyee gedhara giyaa.');
  await expect(outputBox).toHaveValue(/ගියා/);
});

test('Pos_Fun_0016 - Present tense', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('api dhaen vaeda karanavaa.');
  await expect(outputBox).toHaveValue(/වැඩ/);
});

test('Pos_Fun_0017 - Future plan', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('mama heta enavaa.');
  await expect(outputBox).toHaveValue(/හෙට/);
});

test('Pos_Fun_0018 - Pronouns', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('eyaalaa enavaa.');
  await expect(outputBox).toHaveValue(/එයාලා/);
});

test('Pos_Fun_0019 - Singular', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('mama yanna hadhannee.');
  await expect(outputBox).toHaveValue(/මම/);
});

test('Pos_Fun_0020 - Plural', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('api yamu.');
  await expect(outputBox).toHaveValue(/අපි/);
});

test('Pos_Fun_0021 - Brand name', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('Zoom meeting ekak thiyennee.');
  await expect(outputBox).toHaveValue(/Zoom/);
});

test('Pos_Fun_0022 - Place name', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('api Kandy valata yanavaa.');
  await expect(outputBox).toHaveValue(/Kandy/);
});

test('Pos_Fun_0023 - Currency', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('Rs. 5343 gevanna thiyenavaa.');
  await expect(outputBox).toHaveValue(/Rs/);
});

test('Pos_Fun_0024 - Time format', async ({ page }) => {
  const { inputBox, outputBox } = await getIO(page);
  await inputBox.fill('7.30 AM meeting ekak thiyenavaa.');
  await expect(outputBox).toHaveValue(/7\.30/);
});
