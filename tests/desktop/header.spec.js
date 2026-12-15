const {test, expect} = require('@playwright/test');

/**
 * End-to-end coverage for the primary site header on desktop sized window.
 *
 * These tests open an isolated browser context, navigate to the configured
 * Playwright base URL, activate a header link or dropdown item, and verify the
 * resulting URL, destination page heading, or pop-up as appropriate. They cover 
 * the link in the header logo and top-level menu items as well as links nested
 * under "About the Archive" and "Archive Online Store".
 */

//ToDo: Extend to run from more pages rather than just Welcome page
//ToDo: can use cucumber to track test cases
//ToDo: need to handle when screen resizes and moves menu
  //This test only covers "desktop" view i.e. layout for largest width
  //Add a separate folder of tests for tablet/mobile
  //Can define the viewport size in config file under projects
  //Or use function page.setViewportSize({ width: 600, height: 600 })
  //By default, Astra’s breakpoints are:
  //Tablet breakpoint: 921px
  //Mobile breakpoint: 544px
  //Have not found any customised breakpoints in wordpress


test('Header: Logo Link', async ({ browser }) => {
  const context = await browser.newContext()

  const page = await context.newPage();

  //navigate to URL
  await page.goto('/');
  //click on Southern Railways Archive logo in header
  await page.getByRole('link', { name: 'SOUTHERN RAILWAYS ARCHIVE' }).click();
  //check page is correct
  await expect(page).toHaveURL("/");
  await expect(page.locator('xpath=//*[@id="post-89"]/div/div[1]/h1')).toContainText('welcome to the website of the bluebell railway musEUm – Southern Railways Archive');
  
});

// Top-level menu links
test('Menu bar: Welcome', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //find and click on menu link for "Welcome"
  await page.getByRole('link', { name: 'Welcome' }).click();

  //check page is correct
  await expect(page).toHaveURL("/");
  await expect(page.locator('xpath=//*[@id="post-89"]/div/div[1]/h1')).toContainText('welcome to the website of the bluebell railway musEUm – Southern Railways Archive');
    
});

test('Menu bar: News and Articles', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //find and click on menu link for "News and Articles"
  await page.getByRole('link', { name: 'News & Articles' }).click();

  //check page is correct
  await expect(page).toHaveURL("/news-and-articles/");
  await expect(page.locator('h1')).toHaveText("news & Articles");
  
});

// "About the Archive" menu and dropdown links
test('Menu bar: About the Archive', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  await page.getByRole('link', { name: /About the Archive/ }).click();

  //check page is correct
  await expect(page).toHaveURL("/about-the-archive/");
  await expect(page.locator('h1')).toHaveText("About the archive");
  
});


test('Menu bar: About the Archive | Photograph Archive', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //open dropdown then click on "Photograph Archive"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle About the Archive submenu' }).click();
 
  const photographArchiveLink = nav.getByRole('link', { name: 'Photograph Archive' });
  await expect(photographArchiveLink).toBeVisible();
  await photographArchiveLink.click();

  
  //check page is correct
  await expect(page).toHaveURL("/photographs-archive/");
  await expect(page.locator('h1')).toHaveText("photograph archive");
  
});

test('Menu bar: About the Archive | Reference Library', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //open dropdown then click on "Reference Library"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle About the Archive submenu' }).click();
 
  const referenceLibraryLink = nav.getByRole('link', { name: 'Reference Library' });
  await expect(referenceLibraryLink).toBeVisible();
  await referenceLibraryLink.click();

  //check page is correct
  await expect(page).toHaveURL("/reference-library/");
  await expect(page.locator('h1')).toHaveText("reference library");
  
});

test('Menu bar: About the Archive | Document Archive', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //open dropdown then click on "Document Archive"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle About the Archive submenu' }).click();
 
  const documentArchiveLink = nav.getByRole('link', { name: 'Document Archive' });
  await expect(documentArchiveLink).toBeVisible();
  await documentArchiveLink.click();

  //check page is correct
  await expect(page).toHaveURL("/documents/");
  await expect(page.locator('h1')).toHaveText("DOCUMENT ARCHIVE");
  
});

test('Menu bar: About the Archive | Plans & Maps Archive', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //open dropdown then click on "Plans And Maps Archive"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle About the Archive submenu' }).click();
 
  const plansAndMapsArchiveLink = nav.getByRole('link', { name: 'Plans & Maps Archive' });
  await expect(plansAndMapsArchiveLink).toBeVisible();
  await plansAndMapsArchiveLink.click();

  //check page is correct
  await expect(page).toHaveURL("/plans-and-maps-archive/");
  await expect(page.locator('h1')).toHaveText("plans & maps archive");
  
});

test('Menu bar: About the Archive | Bluebell Railway Archive', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //open dropdown then click on "Bluebell Railway Archive"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle About the Archive submenu' }).click();
 
  const blubellRailwayArchiveLink = nav.getByRole('link', { name: 'Bluebell Railway Archive' });
  await expect(blubellRailwayArchiveLink).toBeVisible();
  await blubellRailwayArchiveLink.click();

  //check page is correct
  await expect(page).toHaveURL("/newsletter-signup/");
  await expect(page.locator('h1')).toHaveText("BLUEBELL RAILWAY ARCHIVE");
  
}); 

test('Menu bar: About the Archive | How to donate items', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //open dropdown then click on "How to Donate Items"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle About the Archive submenu' }).click();
 
  const howToDonateLink = nav.getByRole('link', { name: 'How to Donate Items' });
  await expect(howToDonateLink).toBeVisible();
  await howToDonateLink.click();

  //check page is correct
  await expect(page).toHaveURL("/how-to-donate-items/");
  await expect(page.locator('h1')).toHaveText("How to Donate Items");
  
}); 
  
test('Menu bar: About the Archive | Support us', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //open dropdown then click on "Support us"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle About the Archive submenu' }).click();
 
  const supportUsLink = nav.getByRole('link', { name: 'Support Us' });
  await expect(supportUsLink).toBeVisible();
  await supportUsLink.click();

  //check page is correct
  await expect(page).toHaveURL("/support-us/");
  await expect(page.locator('h1')).toHaveText("Support Us");
  
}); 

test('Menu bar: About the Archive | Contact us & Visits', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");


  //open dropdown then click on "Contact us"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle About the Archive submenu' }).click();
 
  const contactUsLink = nav.getByRole('link', { name: 'Contact us & Visits' });
  await expect(contactUsLink).toBeVisible();
  await contactUsLink.click();

  //check page is correct
  await expect(page).toHaveURL("/contact-us-and-visits/");
  await expect(page.locator('h1')).toHaveText("Contact Us & visits");
  
}); 

// "Archive Online Store" menu and category links
test('Menu bar: Archive Online Store', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //Click on "Archive Online Store"
  await page.getByRole('link', { name: /Archive Online Store/ }).click();

  //check page is correct
  await expect(page).toHaveURL("/shop/");
  await expect(page.locator('h1')).toHaveText("Archive Online Store");
  
});

test('Menu bar: Archive Online Store | Document Store', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //open dropdown then click on "Document Store"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle Archive Online Store submenu' }).click();
 
  const documentStoreLink = nav.getByRole('link', { name: 'Document Store' });
  await expect(documentStoreLink).toBeVisible();
  await documentStoreLink.click();

  //check page is correct
  await expect(page).toHaveURL("/product-category/documents/");
  await expect(page.locator('h1')).toHaveText("Documents");
  
});

test('Menu bar: Archive Online Store | Photograph Store', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //open dropdown then click on "Photograph Store"
  //first find the navigation region on the page
  const nav = page.getByRole('navigation', 'Primary Site Navigation');
  //then use a chained locator to find the toggle button in that region
  await nav.getByRole('button', { name: 'Toggle Archive Online Store submenu' }).click();
 
  const photographStoreLink = nav.getByRole('link', { name: 'Photograph Store' });
  await expect(photographStoreLink).toBeVisible();
  await photographStoreLink.click();

  //check page is correct
  await expect(page).toHaveURL("/product-category/photos/");
  await expect(page.locator('h1')).toHaveText("Photographs");
  
});

// Shopping cart entry point
test('Menu bar: Basket', async ({ browser }) => {

  const context = await browser.newContext()

  const page = await context.newPage();
  
  //navigate to URL
  await page.goto("");

  //find and click on menu link for "Welcome"
  await page.getByRole('link', { name: /View Shopping Basket/ }).click();

  //check page is correct
  await expect(page).toHaveURL("/basket/");
  await expect(page.locator('h1')).toHaveText("Basket");  
  
});

test('Menu bar: Facebook', async ({ browser }) => {
  const context = await browser.newContext()

  const page = await context.newPage();

  //navigate to URL
  await page.goto('/');
  //facebook opens in new window
  await page.getByRole('link', { name: 'Facebook' }).click();
  const newPagePromise = page.waitForEvent('popup');
  const newPage = await newPagePromise;

  //only checking URL
  //since external site may require cookie permissions etc to allow to see page
  await expect(newPage).toHaveURL("https://www.facebook.com/BluebellRailwayMuseum/");

});

test('Menu bar: Account', async ({ browser }) => {
  const context = await browser.newContext()

  const page = await context.newPage();

  //navigate to URL
  await page.goto('/');
  await page.getByRole('link', { name: 'Account icon link' }).click();
  //check account login opens
  await expect(page.locator('div').filter({ hasText: 'Username or Email Address' }).nth(2)).toBeVisible();
  //page unchanged
  await expect(page).toHaveURL("/");
});


//TO RUN
//npx playwright test header.spec.js --headed --project chromium