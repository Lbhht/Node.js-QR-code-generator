/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

// 1.
import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([
    {
      type: "input",
      name: "text",
      message: "What do you want to make a QR code of?",
    },
  ])
  .then((answers) => {
    console.log(`Making a QR-code of: ${answers.text}`);
    qrCode(answers.text);
    saveText(answers.text);
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
      console.log("Prompt couldn't be rendered in the current environment");
    } else {
      // Something else went wrong
      console.log("Something else went wrong", error);
    }
  });

function qrCode(text) {
  const png = qr.imageSync(text, { type: "png" });
  fs.writeFile("image.png", png, (err) => {
    if (err) throw err;
    console.log("Creating image file...");
  });
}

function saveText(text) {
  fs.writeFile("imageText.txt", text, (err) => {
    if (err) throw err;
    console.log("Creating text file...");
  });
}
