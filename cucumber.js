export default {
  paths: ["test/features/**/*.feature"],
  import: ["test/step-definitions/**/*.ts", "test/support/**/*.ts"],
  format: ["progress-bar"],
  formatOptions: {
    snippetInterface: "async-await",
  },
  publishQuiet: true,
  // Parallel execution - each scenario runs in separate worker
  parallel: 4, // Number of parallel workers
};
