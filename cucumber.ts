import type { IConfiguration } from "@cucumber/cucumber/api";

const config: Partial<IConfiguration> = {
  paths: ["test/features/**/*.feature"],
  import: ["test/step-definitions/**/*.ts", "test/support/**/*.ts"],
  format: [
    "progress-bar",
    "html:test/reports/cucumber-report.html",
    "json:test/reports/cucumber-report.json",
  ],
  formatOptions: {
    snippetInterface: "async-await",
  },
  publishQuiet: true,
};

export default config;
