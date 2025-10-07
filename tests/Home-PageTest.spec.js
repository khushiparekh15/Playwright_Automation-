const{test, expexct, expect} = require('@playwright/test');

test('Home page', async({page})=>{

    await page.goto('https://spdf.sspluniverse.com/login');

    const pageTitle = page.title();
    console.log('page Title is:',pageTitle);

    await expect(page).toHaveTitle('PDF Processing Tool');

    const pageURL = page.url();

    console.log('page URL is:',pageURL);

    await expect(page).toHaveURL('https://spdf.sspluniverse.com/login');

    await page.close();

});

