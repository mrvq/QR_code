import prompt from "prompt";
import promotQRcode from "../../prompts/prompt-qrcode.js";
import handle from "./handle.js";

async function createQRCode() {
  prompt.get(promotQRcode, handle);
  prompt.start();
}

export default createQRCode;
