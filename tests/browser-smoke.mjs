import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:8000/';
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.url().startsWith(base) && response.status() >= 400) {
      errors.push(response.status() + ' ' + response.url());
    }
  });
  page.on('dialog', dialog => dialog.accept());
  async function visit(path) {
    const response = await page.goto(base + path, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 200, path);
  }
  await visit('index.html');
  assert.equal(await page.locator('#Homeprod .product-card').count(), 9);
  await page.evaluate(() => addToCart(1));
  assert.equal(await page.locator('#cartBadge').innerText(), '1');
  await visit('pages/shop.html');
  assert.equal(await page.locator('#display .product-card').count(), 9);
  await page.locator('.form-select').selectOption({ label: 'Price Low to High' });
  const prices = await page.evaluate(() => filteredProducts.map(p => p.prix * (100 - p.reduction) / 100));
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
  await page.locator('#searchInput').fill('Teether Toy');
  await page.locator('#searchInput').press('Enter');
  assert.ok(await page.locator('#searchdisplay').getByText('Teether Toy').count());
  await visit('pages/singleproduct.html?id=1');
  assert.match(await page.locator('#Productdetail').innerText(), /Teether Toy/);
  await page.evaluate(() => { increaseQty(); addToCart(1, quantity); addToWishlist(1); });
  assert.equal(await page.locator('#qty').innerText(), '2');
  await visit('pages/wishlist.html');
  assert.match(await page.locator('#wishlist').innerText(), /Teether Toy/);
  await visit('pages/cart.html');
  assert.match(await page.locator('#cartItems').innerText(), /Qty: 3/);
  assert.equal(await page.locator('#cartTotal').innerText(), '$38.73');
  await visit('pages/checkout.html');
  assert.equal(await page.locator('#checkoutTotal').innerText(), '$38.73');
  await visit('pages/cart.html');
  await page.evaluate(() => removeItem(0));
  assert.equal(await page.locator('#cartTotal').innerText(), '$0.00');
  await visit('pages/wishlist.html');
  await page.evaluate(() => removeWishlist(1));
  assert.match(await page.locator('#wishlist').innerText(), /wishlist is empty/);
  await visit('pages/singleproduct.html?id=999');
  assert.match(await page.locator('#Productdetail').innerText(), /Product Not Found/);
  for (const path of ['pages/about.html','pages/contactUs.html','pages/privacy.html','pages/terms.html']) await visit(path);
  assert.deepEqual(errors, [], 'Browser JavaScript errors or missing local resources');
  console.log('Frontend browser smoke test passed.');
} finally {
  await browser.close();
}
