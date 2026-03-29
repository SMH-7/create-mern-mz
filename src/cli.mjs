import { createRequire } from "node:module";

import chalk from "chalk";
import prompts from "prompts";

import { scaffold } from "./scaffold.mjs";

const require = createRequire(import.meta.url);
const { version } = require("../package.json");

const run = async () => {
  const arg = process.argv[2];

  if (arg === "--version" || arg === "-v") {
    console.log(version);
    return;
  }

  if (arg === "--help" || arg === "-h") {
    console.log(`
${chalk.bold("create-mern-mz")} v${version}

${chalk.gray("Usage:")}
  npm create mern-mz [project-name]

${chalk.gray("Options:")}
  -h, --help       Show this help message
  -v, --version    Show version number
`);
    return;
  }

  let projectName = arg;

  if (!projectName) {
    const response = await prompts({
      type: "text",
      name: "projectName",
      message: "Project name:",
      validate: (value) =>
        value.length > 0 ? true : "Project name is required",
    });
    projectName = response.projectName;
    if (!projectName) process.exit(1);
  }

  await scaffold(projectName);
};

export { run };
