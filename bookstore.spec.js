// tests/bookstore.spec.js
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const config = require('../config');

test('Book Store Application - Login, search, extract details, logout', async ({ page }) => {

  await page.goto(config.baseUrl);
  await page.click('text=Book Store Application');
  await page.click('#login');
  await page.fill('#userName', config.username);
  await page.fill('#password', config.password);
  await page.click('#login');
  const userNameLabel = page.locator('#userName-value');
  await expect(userNameLabel).toHaveText(config.username);
  //await expect(page.locator('#submit')).toBeVisible();
  await page.click('text=Go To Book Store');
  const searchBox = page.locator('#searchBox');
  await searchBox.fill(config.bookTitle);
  await searchBox.press('Enter');
  await page.getByRole('link', { name: config.bookTitle }).click();
  //await expect(bookRow).toBeVisible();
  const title = await page.getByLabel('Learning JavaScript Design Patterns');
  const author = await page.getByText('Addy Osmani', { exact: true });
  const publisher = await page.getByText('O\'Reilly Media', { exact: true });
  const fileContent = `Title: ${title}\nAuthor: ${author}\nPublisher: ${publisher}`;
  fs.writeFileSync('book_details.txt', fileContent);
  console.log('Book details written to book_details.txt');
  
  await page.click('#submit');
  console.log('UI All Happy');
});