const { test, expect } = require('@playwright/test');
const fs = require('fs');
const config = require('../config');

test('Test reqres.in API interaction', async ({ page }) => {
  await page.goto('https://reqres.in/');
  const button = await page.getByRole('button', { name: "I'm testing something" });
  await button.click();
  await page.waitForTimeout(10000);
  await page.getByRole('button', { name: 'POST' }).click();  //post data

  const textbox = page.getByRole('textbox', { name: 'Request body JSON' });
  await textbox.click();
  await textbox.fill(JSON.stringify(config.newUser));
  await page.locator('#sendBtnText').click();

  const responseStatus = page.locator('#responseStatus');
  await expect(responseStatus).toHaveText(/201/, { timeout: 10000 }); //verify status code is 200 or 201
  const responseBody = page.locator('#responseBody');
  await expect(responseBody).not.toBeEmpty({ timeout: 10000 });
  const postResponseText = await responseBody.textContent();
  const createdUser = JSON.parse(postResponseText);
  const userId = createdUser.id;
  console.log(`User created with ID: ${userId}`);  //log the created user ID
  await page.getByRole('button', { name: 'GET' }).click();
  await page.locator('#sendBtnText').click();
  await expect(responseStatus).toHaveText(/200/, { timeout: 10000 }); //verify status code is 200
  await expect(responseBody).not.toBeEmpty();
  const getResponseText = await responseBody.textContent();
  const fetchedUser = JSON.parse(getResponseText);
  await page.getByRole('button', { name: 'PUT' }).click();

  // Prepare updated data
  const updatedUser = {
    name: config.updatedName,
    job: 'qa'
  };

  await textbox.click();
  await textbox.fill(JSON.stringify(updatedUser));
  await page.locator('#sendBtnText').click();
  await expect(responseStatus).toHaveText(/200/, { timeout: 10000 });
  await expect(responseBody).not.toBeEmpty();
  await expect(responseBody).toContainText(config.updatedName, { timeout: 10000 });
  const putResponseText = await responseBody.textContent();
  const updatedUserResponse = JSON.parse(putResponseText);
  expect(updatedUserResponse.name).toBe(config.updatedName);

  console.log('API All Happy'); //logs happy if all good
});