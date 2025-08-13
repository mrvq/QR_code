import qr from "qrcode-terminal";
import chalk from "chalk";

async function handle(err, result) {
  if (err) {
    console.error(err);
    return;
  }
  const isSmall = result.type === 2;
  qr.generate(result.link, { small: isSmall }, (qrcode) => {
    console.log(chalk.green("QR CODE gerado com sucesso: \n"));
    console.log(qrcode);
  });
  //  console.log("Gerando QR Code...");
  // console.log(result);
}
export default handle;
