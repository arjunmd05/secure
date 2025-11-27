require("dotenv").config();
const { encrypt, decrypt } = require("./utils/crypto");

const input = {
  email: "arjun@example.com",
  password: "Test1234",
};

const encrypted =
  "Lpi1Axv2y/iFo3MPfvlKiwfXvGos7nnh8MwNqlnqtgHUX1SbsF+cJllOSx5ZPDLvxYASfUS56VPH8eR/Fuk+L0zXn2GK/RDV2VudGgw2mxKpXLoJfzkRDd9O6TzqvYZf";
console.log("Encrypted:", encrypted);

const decrypted = JSON.parse(decrypt(encrypted));
console.log("Decrypted:", decrypted);
