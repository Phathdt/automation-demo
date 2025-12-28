import { WebDriver, By, until } from "selenium-webdriver";

export class UserFormPage {
  private driver: WebDriver;

  // Selectors
  private readonly selectors = {
    pageTitle: By.xpath("//h1[text()='User Form']"),
    nameInput: By.css("input[placeholder='Enter your name']"),
    ageInput: By.css("input[placeholder='Enter your age']"),
    submitButton: By.css("button[type='submit']"),
    toast: By.css("[data-sonner-toast]"),
  };

  constructor(driver: WebDriver) {
    this.driver = driver;
  }

  async waitForPageLoad(): Promise<void> {
    await this.driver.wait(
      until.elementLocated(this.selectors.pageTitle),
      10000
    );
  }

  async enterName(name: string): Promise<void> {
    const input = await this.driver.findElement(this.selectors.nameInput);
    await input.clear();
    await input.sendKeys(name);
  }

  async enterAge(age: number): Promise<void> {
    const input = await this.driver.findElement(this.selectors.ageInput);
    await input.clear();
    await input.sendKeys(age.toString());
  }

  async clickSubmit(): Promise<void> {
    const button = await this.driver.findElement(this.selectors.submitButton);
    await button.click();
  }

  async getToastMessage(): Promise<string> {
    const toast = await this.driver.wait(
      until.elementLocated(this.selectors.toast),
      5000
    );
    return await toast.getText();
  }

  async isToastVisible(): Promise<boolean> {
    try {
      await this.driver.wait(
        until.elementLocated(this.selectors.toast),
        5000
      );
      return true;
    } catch {
      return false;
    }
  }

  async getNameInputValue(): Promise<string> {
    const input = await this.driver.findElement(this.selectors.nameInput);
    return await input.getAttribute("value");
  }

  async getAgeInputValue(): Promise<string> {
    const input = await this.driver.findElement(this.selectors.ageInput);
    return await input.getAttribute("value");
  }

  async fillForm(name: string, age: number): Promise<void> {
    await this.enterName(name);
    await this.enterAge(age);
  }

  async submitForm(name: string, age: number): Promise<void> {
    await this.fillForm(name, age);
    await this.clickSubmit();
  }
}
