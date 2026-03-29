import { execSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

import chalk from "chalk";
import fs from "fs-extra";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const templatesDir = path.join(currentDir, "..", "templates");
const placeholder = "{{PROJECT_NAME}}";

const replacePlaceholders = (content, projectName) =>
  content.replaceAll(placeholder, projectName);

const getAllFiles = async (directory) => {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await getAllFiles(fullPath)));
    } else {
      files.push(fullPath);
    }
  }
  return files;
};

const hasCommand = (cmd) => {
  try {
    execSync(`command -v ${cmd}`, { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};

const scaffold = async (projectName) => {
  const targetDir = path.resolve(process.cwd(), projectName);
  const name = path.basename(targetDir);

  if (fs.existsSync(targetDir)) {
    console.error(chalk.red(`Directory "${name}" already exists.`));
    process.exit(1);
  }

  if (!hasCommand("git")) {
    console.error(chalk.red("git is required but not installed."));
    process.exit(1);
  }

  if (!hasCommand("pnpm")) {
    console.error(
      chalk.red("pnpm is required but not installed. Run: npm install -g pnpm"),
    );
    process.exit(1);
  }

  console.log(chalk.blue(`\nScaffolding ${name}...\n`));

  await fs.copy(templatesDir, targetDir);

  const files = await getAllFiles(targetDir);
  for (const filePath of files) {
    const content = await fs.readFile(filePath, "utf8");
    const replaced = replacePlaceholders(content, name);
    await fs.writeFile(filePath, replaced);

    if (filePath.endsWith(".tmpl")) {
      const newPath = filePath.replace(/\.tmpl$/, "");
      await fs.rename(filePath, newPath);
    }
  }

  console.log(chalk.gray("Initializing git..."));
  execSync("git init", { cwd: targetDir, stdio: "ignore" });

  console.log(chalk.gray("Installing dependencies..."));
  try {
    execSync("pnpm install", { cwd: targetDir, stdio: "inherit" });
  } catch {
    console.error(
      chalk.yellow("\nDependency installation failed. You can retry manually:"),
    );
    console.log(`  cd ${name}`);
    console.log(`  pnpm install\n`);
    return;
  }

  console.log(chalk.green(`\n✓ ${name} is ready!\n`));
  console.log(`  cd ${name}`);
  console.log(`  pnpm db:up`);
  console.log(`  pnpm dev\n`);
};

export { scaffold };
