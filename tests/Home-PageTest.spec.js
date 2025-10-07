const{test, expexct, expect} = require('@playwright/test');

test('Home page', async({page})=>{

    await page.goto('https://google.com');

    const pageTitle = page.title();
    console.log('page Title is:',pageTitle);

    await expect(page).toHaveTitle('Google');

    const pageURL = page.url();

    console.log('page URL is:',pageURL);

    await expect(page).toHaveURL('https://www.google.com');

    await page.close();

})