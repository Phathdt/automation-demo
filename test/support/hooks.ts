import { Before, After, BeforeAll, AfterAll, Status } from "@cucumber/cucumber";
import { CustomWorld } from "./world.js";

// Import chromedriver to set up the driver
import "chromedriver";

BeforeAll(async function () {
  console.log("Starting test suite...");
});

Before(async function (this: CustomWorld) {
  await this.initDriver();
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    // Take screenshot on failure
    try {
      const screenshot = await this.driver.takeScreenshot();
      this.attach(screenshot, "image/png");
    } catch (error) {
      console.error("Failed to take screenshot:", error);
    }
  }
  await this.quitDriver();
});

AfterAll(async function () {
  console.log("Test suite completed.");
});
