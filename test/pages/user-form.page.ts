import { WebDriver, By, until, Key } from "selenium-webdriver";

export class UserFormPage {
  private driver: WebDriver;

  // Selectors
  private readonly selectors = {
    pageTitle: By.xpath("//h1[text()='User Form']"),
    nameInput: By.css("input[placeholder='Enter your name']"),
    emailInput: By.css("input[placeholder='Enter your email']"),
    ageInput: By.css("input[placeholder='Enter your age']"),
    termsCheckbox: By.css("#terms"),
    submitButton: By.css("button[type='submit']"),
    resetButton: By.xpath("//button[text()='Reset']"),
    toast: By.css("[data-sonner-toast]"),
    toastTitle: By.css("[data-sonner-toast] [data-state]"),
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
    await input.click();
    await input.sendKeys(Key.CONTROL, "a");
    await input.sendKeys(name);
  }

  async enterAge(age: number): Promise<void> {
    const input = await this.driver.findElement(this.selectors.ageInput);
    await input.click();
    await input.sendKeys(Key.CONTROL, "a");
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
    // Wait for toast to fully render
    await this.driver.sleep(300);
    return await toast.getText();
  }

  async isToastVisible(): Promise<boolean> {
    try {
      await this.driver.wait(
        until.elementLocated(this.selectors.toast),
        3000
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

  // New methods for email field
  async enterEmail(email: string): Promise<void> {
    const input = await this.driver.findElement(this.selectors.emailInput);
    await input.click();
    await input.sendKeys(Key.CONTROL, "a");
    await input.sendKeys(email);
  }

  async getEmailInputValue(): Promise<string> {
    const input = await this.driver.findElement(this.selectors.emailInput);
    return await input.getAttribute("value");
  }

  // New methods for terms checkbox
  async checkTermsCheckbox(): Promise<void> {
    const checkbox = await this.driver.findElement(this.selectors.termsCheckbox);
    // For Radix UI checkbox, we need to check the aria-checked attribute
    const ariaChecked = await checkbox.getAttribute("aria-checked");
    if (ariaChecked !== "true") {
      await checkbox.click();
      // Wait for state to update
      await this.driver.sleep(200);
    }
  }

  async uncheckTermsCheckbox(): Promise<void> {
    const checkbox = await this.driver.findElement(this.selectors.termsCheckbox);
    const ariaChecked = await checkbox.getAttribute("aria-checked");
    if (ariaChecked === "true") {
      await checkbox.click();
      // Wait for state to update
      await this.driver.sleep(200);
    }
  }

  async isTermsCheckboxChecked(): Promise<boolean> {
    const checkbox = await this.driver.findElement(this.selectors.termsCheckbox);
    const ariaChecked = await checkbox.getAttribute("aria-checked");
    return ariaChecked === "true";
  }

  // New methods for reset button
  async clickReset(): Promise<void> {
    const button = await this.driver.findElement(this.selectors.resetButton);
    await button.click();
  }

  // Enhanced form filling methods
  async fillCompleteForm(
    name: string,
    email: string,
    age: number,
    acceptTerms: boolean = false
  ): Promise<void> {
    await this.enterName(name);
    await this.enterEmail(email);
    await this.enterAge(age);
    if (acceptTerms) {
      await this.checkTermsCheckbox();
    }
  }

  async submitCompleteForm(
    name: string,
    email: string,
    age: number,
    acceptTerms: boolean = false
  ): Promise<void> {
    await this.fillCompleteForm(name, email, age, acceptTerms);
    await this.clickSubmit();
  }

  // Helper to get all form field values
  async getFormFieldValues(): Promise<{
    name: string;
    email: string;
    age: string;
    termsChecked: boolean;
  }> {
    return {
      name: await this.getNameInputValue(),
      email: await this.getEmailInputValue(),
      age: await this.getAgeInputValue(),
      termsChecked: await this.isTermsCheckboxChecked(),
    };
  }

  // Helper to verify form is empty (after reset)
  async isFormEmpty(): Promise<boolean> {
    const values = await this.getFormFieldValues();
    return (
      values.name === "" &&
      values.email === "" &&
      values.age === "1" && // Default age
      values.termsChecked === false
    );
  }
}
