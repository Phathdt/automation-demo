import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "chai";
import { CustomWorld } from "../support/world.js";
import { UserFormPage } from "../pages/user-form.page.js";

// Increase default timeout to 30 seconds
setDefaultTimeout(30000);

let userFormPage: UserFormPage;

Given("I am on the user form page", async function (this: CustomWorld) {
  userFormPage = new UserFormPage(this.driver);
  await this.navigateTo("/");
  await userFormPage.waitForPageLoad();
});

When(
  "I enter {string} as my name",
  async function (this: CustomWorld, name: string) {
    await userFormPage.enterName(name);
  }
);

When(
  "I enter {int} as my age",
  async function (this: CustomWorld, age: number) {
    await userFormPage.enterAge(age);
  }
);

When("I click the submit button", async function (this: CustomWorld) {
  await userFormPage.clickSubmit();
});

When(
  "I fill the form with name {string} and age {int}",
  async function (this: CustomWorld, name: string, age: number) {
    await userFormPage.fillForm(name, age);
  }
);

When("I submit the form", async function (this: CustomWorld) {
  await userFormPage.clickSubmit();
});

Then(
  "I should see a success toast with message {string}",
  async function (this: CustomWorld, expectedMessage: string) {
    const isVisible = await userFormPage.isToastVisible();
    expect(isVisible, "Toast should be visible").to.be.true;

    const actualMessage = await userFormPage.getToastMessage();
    expect(actualMessage).to.equal(expectedMessage);
  }
);

Then(
  "I should see a toast message containing {string}",
  async function (this: CustomWorld, expectedText: string) {
    const isVisible = await userFormPage.isToastVisible();
    expect(isVisible, "Toast should be visible").to.be.true;

    const actualMessage = await userFormPage.getToastMessage();
    expect(actualMessage).to.include(expectedText);
  }
);

Then("I should not see a success toast", async function (this: CustomWorld) {
  // Form validation prevents submission, so no toast should appear
  // Just wait briefly and check
  await this.driver.sleep(500);
  const isVisible = await userFormPage.isToastVisible();
  expect(isVisible, "Toast should NOT be visible for invalid form").to.be.false;
});

Then(
  "I should see the page title {string}",
  async function (this: CustomWorld, expectedTitle: string) {
    const pageSource = await this.driver.getPageSource();
    expect(pageSource).to.include(expectedTitle);
  }
);

Then(
  "the age input should have value {string}",
  async function (this: CustomWorld, expectedValue: string) {
    const actualValue = await userFormPage.getAgeInputValue();
    expect(actualValue).to.equal(expectedValue);
  }
);
