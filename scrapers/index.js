'use strict';

const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();
    for (let index = 1; index < 10; index++) {
        console.log(
          `Getting page: https://www.postman.com/explore/collections?sort=forkCount&filter=&page=${index}`
        );
      await page.goto(
        `https://www.postman.com/explore/collections?sort=forkCount&filter=&page=${index}`
      );
      await page.waitForSelector('[data-testid="network-entity-list-item"]');
      const items = await page.$$eval(
        '[data-testid="network-entity-list-item"]',
        (items) =>
          items.map((item) => ({
            name: item
              .querySelector('a[data-testid="entity-heading-link"]')
              ?.textContent.trim(),
            publisher: item.querySelector(
              'a[data-testid="entity-publisher-info__link"]')?.textContent.trim(),
            href: item.querySelector('a[data-testid="entity-heading-link"]')
              ?.href,
          }))
      );
      items.forEach((item) => {
        console.log(item.name, item.href, item.publisher);
        console.log("--------------------------------");
      });
    }
    await browser.close();
})();