import chalk from "chalk";

const promptQRCode = [
  {
    description: chalk.blue("Digite o Link para gerar o QR Code:"),
    name: "link",
    //required: true
  },
  {
    description: chalk.blue(
      "Escolha entre o tipo do QR Code (1 - NORMAL OU (2 - TERMINAL)):"
    ),
    pattern: /^[1-2]$/,
    name: "type",
    message: chalk.red.italic("Escolha apenas entre 1 e 2"),
    required: true,
  },
];

export default promptQRCode;
