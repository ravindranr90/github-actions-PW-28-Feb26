
import test from "@playwright/test"  


test("Learn GitHub Actions", async ({ page }) => {
   
    await page.goto('http://leaftaps.com/opentaps/control/main');

    await page.locator(`//input[@id="username"]`).fill("demosalesmanager");

    await page.locator(`//input[@id="password"]`).fill("crmsfa");

    await page.locator(`//input[@class="decorativeSubmit"]`).click({timeout:3000}); // action timeout

    await page.locator(`//a[contains(text(),"CRM")]`).click();

})