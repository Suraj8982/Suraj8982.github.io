import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { pages } from '../../src/content';

const at = (page: Page, iso: string) => page.clock.setFixedTime(new Date(iso));
let errors: string[];
test.beforeEach(({ page }) => {
  errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
});
test.afterEach(({}, info) => { if (!info.title.includes('wrong address')) expect(errors).toEqual([]); });

for (const p of pages) {
  test(`${p.label}: loads cleanly, fits the screen and is accessible`, async ({ page }, info) => {
    await page.goto(p.path);
    await expect(page).toHaveTitle(p.title);
    await expect(page).toHaveURL(p.path);
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    await page.screenshot({ path: `test-results/shots/${info.project.name}-${p.label.replace(' ', '')}.png`, fullPage: true });
  });
}

test('pages are readable without JavaScript', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  for (const p of pages) {
    await page.goto(p.path);
    await expect(page.locator('h1')).toBeVisible();
  }
});

test('the board, the company box and both buttons show without scrolling', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByLabel(/Put your company on the board/)).toBeInViewport({ ratio: 1 });
  for (const row of [0, 1, 2, 3, 4]) await expect(page.locator('.board li').nth(row)).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.about')).toBeInViewport({ ratio: 1 });
  for (const name of ['Download CV', 'Book an interview']) await expect(page.locator('.hero').getByRole('link', { name })).toBeInViewport({ ratio: 1 });
  for (const text of ['Lands in Dubai', 'Notice period', 'Experience', 'Visa']) await expect(page.locator('.facts').getByText(text, { exact: true })).toBeVisible();
});

test('a visitor puts their company on the board and carries it to check-in', async ({ page }) => {
  await at(page, '2026-12-22T08:00:00Z');
  await page.goto('/');
  await expect(page.locator('.clock')).toHaveText(/12:00/);
  const box = page.getByLabel(/Put your company on the board/);
  await box.fill('Desert Air');
  await box.press('Enter');
  await expect(page.locator('.board li').first().locator('.dest')).toHaveText(/^DESERT AIR\s*$/, { timeout: 4000 });
  await expect(page.locator('.board li').first()).toContainText('boarding');
  await expect(page.locator('.path li').last()).toContainText('Desert Air');
  await expect(page).toHaveURL('/?for=Desert%20Air');
  await page.getByRole('link', { name: 'Check in for Desert Air' }).click();
  await expect(page.getByLabel('Company')).toHaveValue('Desert Air');
  await page.getByLabel('Your name').fill('Noor');
  await page.getByLabel('Day').fill('2027-01-18');
  await expect(page.locator('.live')).toContainText('Noor, Desert Air');
  await expect(page.locator('.live')).toContainText('18 January 2027, morning');
  await page.goBack();
  await expect(page.locator('.board li').first()).toContainText('desert air');
});

test('a personal link opens with the company on the board, and odd names are safe', async ({ page }) => {
  await page.goto('/?for=Emirates%20NBD');
  await expect(page.locator('.board li').first()).toContainText('emirates nbd');
  await expect(page.getByRole('link', { name: 'Check in for Emirates NBD' })).toBeVisible();
  await page.goto('/?for=' + encodeURIComponent('<img src=x onerror=alert(1)>'));
  await expect(page.locator('.reply')).toContainText('<img src=x');
  await expect(page.locator('.reply img, .board img')).toHaveCount(0);
  await page.getByLabel(/Put your company on the board/).fill('شركة');
  await page.getByRole('button', { name: 'Flip the board' }).click();
  await expect(page.getByText('The board only has English letters and numbers.')).toBeVisible();
  await page.getByLabel(/Put your company on the board/).fill('');
  await page.getByRole('button', { name: 'Flip the board' }).click();
  await expect(page.locator('.board li').first()).toContainText('dubai, uae');
});

test('tapping a career stop flies the plane there', async ({ page }) => {
  await page.goto('/');
  await page.locator('.path button').nth(1).click();
  await expect(page.locator('.track span')).toHaveAttribute('style', /33\.3/);
  await expect(page.locator('.stopover')).toContainText('40% faster');
  await expect(page.locator('.board li.here')).toContainText('impetus');
  await page.locator('.stopover').getByRole('link').click();
  await expect(page).toHaveURL('/flights');
});

test('the board sound is off until asked for', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Sound off' }).click();
  await expect(page.getByRole('button', { name: 'Sound on' })).toHaveAttribute('aria-pressed', 'true');
  await page.waitForTimeout(600);
  await page.getByRole('button', { name: 'Sound on' }).click();
  await expect(page.getByRole('button', { name: 'Sound off' })).toBeVisible();
});

test('the sentiment demo shows the fix', async ({ page }, info) => {
  await page.goto('/flights');
  await expect(page.locator('.moods .wrong')).toHaveCount(2);
  await page.getByRole('button', { name: 'After my fix' }).click();
  await expect(page.locator('.moods li b')).toHaveText(['Negative', 'Positive', 'Negative']);
  await page.waitForTimeout(500);
  await page.locator('.moods').screenshot({ path: `test-results/shots/${info.project.name}-moods.png` });
});

test('a skill flips the board to where it was used', async ({ page }) => {
  await page.goto('/');
  const stops = page.locator('.board li a');
  await expect(stops).toHaveCount(7);
  // The buttons must not jump when the board changes.
  const buttons = () => page.locator('.filter div').evaluate((e) => Math.round(e.getBoundingClientRect().top + scrollY));
  const before = await buttons();
  await page.getByRole('button', { name: 'AWS' }).click();
  await expect(stops).toHaveCount(2);
  await expect(stops.first()).toContainText('leaseledger');
  await expect(stops.first().locator('.dest')).toHaveText(/^LEASELEDGER\s*$/, { timeout: 4000 });
  expect(await buttons()).toBe(before);
  await page.getByRole('button', { name: 'Career path' }).click();
  await expect(stops).toHaveCount(7);
});

test('the career path plays stop by stop, then rests on the way to Dubai', async ({ page }, info) => {
  await at(page, '2026-12-22T08:00:00Z');
  await page.addInitScript(() => {
    const seen: string[] = ((window as any).lit = []);
    new MutationObserver(() => {
      const t = document.querySelector('.board li.here .sr')?.textContent?.split(',')[0];
      if (t && seen.at(-1) !== t) seen.push(t);
    }).observe(document, { subtree: true, childList: true, attributes: true });
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'My career path' })).toBeVisible();
  const lit = () => page.evaluate(() => (window as any).lit);
  const stops = ['rgpv university', 'impetus technologies', 'bounteous india'];
  await expect.poll(lit).toEqual(stops);
  await expect(page.locator('.board li.here')).toHaveCount(0);
  await expect(page.locator('.track span')).toHaveAttribute('style', /83\.3/);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `test-results/shots/${info.project.name}-path.png` });
  await page.getByRole('button', { name: 'Career path' }).click();
  await expect.poll(lit).toEqual([...stops, ...stops]);
  await page.getByRole('button', { name: 'Java', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Where I have used Java' })).toBeVisible();
  await expect(page.locator('.path li.dim b')).toHaveText(['University', 'Dubai']);
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `test-results/shots/${info.project.name}-java.png`, fullPage: true });
});

test('a skill from a personal project does not claim a job', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'React' }).click();
  await expect(page.getByText('I used it in LeaseLedger, my own project.')).toBeVisible();
  await expect(page.locator('.path li.dim')).toHaveCount(4);
});

test('the passport shows the photo', async ({ page }) => {
  await page.goto('/passport');
  const photo = page.getByRole('img', { name: 'Suraj Chelani' });
  await expect(photo).toBeVisible();
  expect(await photo.evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(300);
});

test('PostgreSQL shows both jobs and LeaseLedger', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'PostgreSQL' }).click();
  await expect(page.locator('.board li a .sr')).toHaveText([/^leaseledger/, /^bounteous/, /^impetus/]);
});

test('the main page points to the skills in Baggage', async ({ page }, info) => {
  await page.goto('/');
  const sign = page.getByRole('link', { name: /Baggage claim: the skills I have worked on/ });
  await expect(sign).toBeVisible();
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `test-results/shots/${info.project.name}-sign.png` });
  await sign.click();
  await expect(page).toHaveURL('/baggage');
});

test('the board flips when it opens, and stays still for reduced motion', async ({ page }) => {
  const watch = () => page.addInitScript(() => {
    (window as any).seen = new Set();
    setInterval(() => { if (document.readyState === 'loading') return; const t = document.querySelector('.board .dest:not(.heads *)')?.textContent; if (t) (window as any).seen.add(t); }, 10);
  });
  await watch();
  await page.goto('/');
  await page.waitForTimeout(1800);
  // A busy computer skips frames on purpose, so only ask that the letters changed before they settled.
  expect(await page.evaluate(() => (window as any).seen.size)).toBeGreaterThan(1);
  await expect(page.locator('.board li .dest').first()).toHaveText(/^DUBAI, UAE\s*$/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.waitForFunction(() => (window as any).seen.size > 0);
  await page.waitForTimeout(600);
  expect(await page.evaluate(() => [...(window as any).seen].map((t) => t.trimEnd()))).toEqual(['DUBAI, UAE']);
});

test('the site says "landed" from 15 January, Dubai time', async ({ page }) => {
  await at(page, '2027-01-14T20:30:00Z');
  await page.goto('/');
  await expect(page.getByText('Ready to meet')).toBeVisible();
  await expect(page.locator('.track span')).toHaveAttribute('style', /100%/, { timeout: 8000 });
  await expect(page.locator('.board li a').first()).toContainText('landed');
  await page.goto('/check-in');
  await expect(page.getByText('I am in Dubai and ready to meet')).toBeVisible();
});

test('suitcases open and the phone menu works', async ({ page }, info) => {
  await page.goto('/');
  if (info.project.name === 'phone') {
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
  }
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Baggage' }).click();
  await expect(page).toHaveURL('/baggage');
  if (info.project.name === 'phone') await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
  await page.getByRole('button', { name: 'AI', exact: true }).click();
  await expect(page.locator('#contents')).toContainText('Output guardrails');
});

test('check-in prepares the right email and never claims it was sent', async ({ page }, info) => {
  await at(page, '2026-12-22T08:00:00Z');
  await page.goto('/check-in');
  await expect(page.getByLabel('Day')).toHaveAttribute('min', '2027-01-15');
  await page.getByRole('radio', { name: 'Video call' }).check();
  await expect(page.getByLabel('Day')).toHaveAttribute('min', '2026-12-23');
  await page.getByRole('button', { name: 'Prepare email' }).click();
  await expect(page.getByText('Your email is ready to send')).toHaveCount(0); // empty form is refused
  await page.getByLabel('Day').fill('2027-01-18');
  await page.getByRole('radio', { name: 'Afternoon' }).check();
  await page.getByLabel('Your name').fill('Noor Test');
  await page.getByLabel('Company').fill('Example & Sons');
  await page.getByLabel('Work email').fill('noor@example.com');
  await page.getByRole('button', { name: 'Prepare email' }).click();
  await expect(page.getByRole('heading', { name: 'Your email is ready to send' })).toBeFocused();
  const link = new URL((await page.getByRole('link', { name: 'Open in Gmail' }).getAttribute('href'))!);
  expect(link.searchParams.get('to')).toBe('surajchelani012@gmail.com');
  for (const s of ['Video call', '18 January 2027', 'Afternoon (Dubai time)', 'Noor Test', 'Example & Sons', 'noor@example.com']) expect(link.searchParams.get('body')).toContain(s);
  await page.screenshot({ path: `test-results/shots/${info.project.name}-draft.png`, fullPage: true });
});

test('every page offers WhatsApp, and the next links lead through the whole site', async ({ page }) => {
  await page.goto('/');
  for (const path of ['/flights', '/baggage', '/leaseledger', '/control-tower', '/passport', '/check-in']) {
    await expect(page.getByRole('navigation', { name: 'Contact' }).getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/919755023552\?text=/);
    await page.locator('.next').click();
    await expect(page).toHaveURL(path);
  }
  await expect(page.locator('.next')).toHaveCount(0);
});

test('the CV downloads', async ({ page, request }) => {
  await page.goto('/');
  const href = await page.getByRole('link', { name: 'Download CV' }).getAttribute('href');
  const cv = await request.get(href!);
  expect(cv.headers()['content-type']).toBe('application/pdf');
  expect((await cv.body()).subarray(0, 4).toString()).toBe('%PDF');
});

test('a wrong address shows a helpful page', async ({ page }) => {
  expect((await page.goto('/nowhere'))!.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Wrong gate' })).toBeVisible();
});

test('Control Tower: lock on gives one booking, lock off gives several', async ({ page }, info) => {
  await page.goto('/control-tower');
  await page.getByRole('button', { name: 'Race for seat 1A' }).click();
  await expect(page.getByText(/Booked by passenger \d/)).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('.score dd')).toHaveText(['1', '7', '0']);
  await page.screenshot({ path: `test-results/shots/${info.project.name}-locked.png`, fullPage: true });
  await page.getByRole('button', { name: 'Lock off' }).click();
  await page.getByRole('button', { name: 'Race for seat 1A' }).click();
  await expect(page.getByText(/\d people hold the same seat/)).toBeVisible({ timeout: 15_000 });
  await page.screenshot({ path: `test-results/shots/${info.project.name}-unlocked.png`, fullPage: true });
});

// Small and large phones, a phone on its side, a folding phone, tablets, laptops and a big monitor.
const screens = [[320, 568], [344, 882], [360, 800], [375, 667], [412, 915], [430, 932], [599, 900], [600, 960], [768, 1024], [844, 390], [899, 700], [1024, 768], [1160, 800], [1920, 1080]];
for (const [width, height] of screens) {
  test(`every page fits a ${width} by ${height} screen`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'the size is set here, so one run is enough');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height });
    for (const p of pages) {
      await page.goto(p.path);
      await page.evaluate(() => document.fonts.ready);
      const problems = await page.evaluate(() => {
        const found: string[] = [];
        const name = (e: Element) => `${e.tagName}.${e.className} "${e.textContent!.trim().slice(0, 30)}"`;
        if (document.documentElement.scrollWidth > innerWidth) found.push('the page scrolls sideways');
        for (const e of document.querySelectorAll<HTMLElement>('#root *:not(.sr, .skip, .who, svg *)')) {
          const box = e.getBoundingClientRect();
          if (!box.width || !box.height || e.closest('.sr, .who, .skip')) continue;
          if (box.left < -1 || box.right > innerWidth + 1) found.push(`${name(e)} leaves the screen`);
          const style = getComputedStyle(e);
          if (e.scrollWidth > e.clientWidth + 1 && style.display !== 'inline' && !e.matches('.track, .track *, .belt, .stamp')) found.push(`${name(e)} is wider than its box`);
          if (e.matches('button, .btn, nav a, .sign, .board a, input:not([type=radio])') && box.height < 40) found.push(`${name(e)} is too small to tap`);
          if (e.matches('input, textarea') && parseFloat(style.fontSize) < 16) found.push(`${name(e)} makes iPhones zoom in`);
        }
        return found;
      });
      expect(problems, p.label).toEqual([]);
    }
  });
}
