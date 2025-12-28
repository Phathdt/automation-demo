import { World, IWorldOptions, setWorldConstructor } from "@cucumber/cucumber";
import { Builder, WebDriver, Browser } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome.js";

export interface CustomWorldParameters {
  baseUrl: string;
}

export class CustomWorld extends World<CustomWorldParameters> {
  driver!: WebDriver;
  baseUrl: string;

  constructor(options: IWorldOptions<CustomWorldParameters>) {
    super(options);
    this.baseUrl = options.parameters.baseUrl || "http://localhost:5173";
  }

  async initDriver(): Promise<void> {
    const options = new chrome.Options();

    // Check for headless mode (default: true)
    const isHeadless = process.env.HEADLESS !== "false";

    if (isHeadless) {
      options.addArguments("--headless=new");
    }

    options.addArguments("--no-sandbox");
    options.addArguments("--disable-dev-shm-usage");
    options.addArguments("--window-size=1920,1080");

    this.driver = await new Builder()
      .forBrowser(Browser.CHROME)
      .setChromeOptions(options)
      .build();

    await this.driver.manage().setTimeouts({
      implicit: 5000,
      pageLoad: 30000,
    });
  }

  async quitDriver(): Promise<void> {
    if (this.driver) {
      await this.driver.quit();
    }
  }

  async navigateTo(path: string = "/"): Promise<void> {
    await this.driver.get(`${this.baseUrl}${path}`);
  }
}

setWorldConstructor(CustomWorld);
