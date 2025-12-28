import { When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "chai";
import { CustomWorld } from "../support/world.js";
import { UserFormPage } from "../pages/user-form.page.js";

// Increase default timeout to 30 seconds
setDefaultTimeout(30000);

// Helper function to get UserFormPage instance
function getUserFormPage(driver: any): UserFormPage {
  return new UserFormPage(driver);
}

// Email field steps
When(
  "I enter {string} as my email",
  async function (this: CustomWorld, email: string) {
    const userFormPage = getUserFormPage(this.driver);
    await userFormPage.enterEmail(email);
  }
);

Then(
  "the email input should be empty",
  async function (this: CustomWorld) {
    const userFormPage = getUserFormPage(this.driver);
    const value = await userFormPage.getEmailInputValue();
    expect(value).to.equal("");
  }
);

Then(
  "the email input should have value {string}",
  async function (this: CustomWorld, expectedValue: string) {
    const userFormPage = getUserFormPage(this.driver);
    const value = await userFormPage.getEmailInputValue();
    expect(value).to.equal(expectedValue);
  }
);

// Terms checkbox steps
When("I check the terms checkbox", async function (this: CustomWorld) {
  const userFormPage = getUserFormPage(this.driver);
  await userFormPage.checkTermsCheckbox();
});

When("I check the terms checkbox again", async function (this: CustomWorld) {
  const userFormPage = getUserFormPage(this.driver);
  await userFormPage.checkTermsCheckbox();
});

When("I uncheck the terms checkbox", async function (this: CustomWorld) {
  const userFormPage = getUserFormPage(this.driver);
  await userFormPage.uncheckTermsCheckbox();
});

When("I do not check the terms checkbox", async function (this: CustomWorld) {
  const userFormPage = getUserFormPage(this.driver);
  // This is implicit - terms checkbox is unchecked by default
  // Just verify it's unchecked
  const isChecked = await userFormPage.isTermsCheckboxChecked();
  expect(isChecked, "Terms checkbox should be unchecked").to.be.false;
});

Then(
  "the terms checkbox should be checked",
  async function (this: CustomWorld) {
    const userFormPage = getUserFormPage(this.driver);
    const isChecked = await userFormPage.isTermsCheckboxChecked();
    expect(isChecked, "Terms checkbox should be checked").to.be.true;
  }
);

Then(
  "the terms checkbox should not be checked",
  async function (this: CustomWorld) {
    const userFormPage = getUserFormPage(this.driver);
    const isChecked = await userFormPage.isTermsCheckboxChecked();
    expect(isChecked, "Terms checkbox should not be checked").to.be.false;
  }
);

// Reset button steps
When("I click the reset button", async function (this: CustomWorld) {
  const userFormPage = getUserFormPage(this.driver);
  await userFormPage.clickReset();
  // Wait for reset toast to appear
  await this.driver.sleep(500);
});

Then("the form should be empty", async function (this: CustomWorld) {
  const userFormPage = getUserFormPage(this.driver);
  const isEmpty = await userFormPage.isFormEmpty();
  expect(isEmpty, "Form should be empty after reset").to.be.true;
});

Then(
  "the name input should be empty",
  async function (this: CustomWorld) {
    const userFormPage = getUserFormPage(this.driver);
    const value = await userFormPage.getNameInputValue();
    expect(value).to.equal("");
  }
);


// Complete form filling steps
When(
  "I fill the complete form with:",
  async function (this: CustomWorld, dataTable) {
    const userFormPage = getUserFormPage(this.driver);

    const data = dataTable.rowsHash();
    const name = data.name;
    const email = data.email;
    const age = parseInt(data.age, 10);
    const terms = data.terms === "true";

    await userFormPage.fillCompleteForm(name, email, age, terms);
  }
);

// Form validation error steps
Then(
  "I should see form validation error for email field",
  async function (this: CustomWorld) {
    const userFormPage = getUserFormPage(this.driver);
    // Check if form prevents submission by ensuring no success toast appears
    const isToastVisible = await userFormPage.isToastVisible();
    expect(isToastVisible, "No success toast should appear with invalid email").to
      .be.false;

    // Additionally, wait a moment and verify email field still has focus or shows error
    await this.driver.sleep(300);
  }
);

Then(
  "I should see form validation error for terms field",
  async function (this: CustomWorld) {
    const userFormPage = getUserFormPage(this.driver);
    // Check if form prevents submission
    const isToastVisible = await userFormPage.isToastVisible();
    expect(
      isToastVisible,
      "No success toast should appear without accepting terms"
    ).to.be.false;

    await this.driver.sleep(300);
  }
);

Then(
  "I should see form validation error for name field",
  async function (this: CustomWorld) {
    const userFormPage = getUserFormPage(this.driver);
    const isToastVisible = await userFormPage.isToastVisible();
    expect(isToastVisible, "No success toast should appear without name").to.be
      .false;

    await this.driver.sleep(300);
  }
);

Then(
  "I should see form validation error for age field",
  async function (this: CustomWorld) {
    const userFormPage = getUserFormPage(this.driver);
    const isToastVisible = await userFormPage.isToastVisible();
    expect(isToastVisible, "No success toast should appear with invalid age").to
      .be.false;

    await this.driver.sleep(300);
  }
);
