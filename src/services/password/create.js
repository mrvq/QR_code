import chalk from "chalk";
import handle from "./handle.js";

async function createPassword() {
  console.log(chalk.green("Gerando senha..."));
  const password = await handle();
  console.log("Senha gerada:", password);
}

export default createPassword;
