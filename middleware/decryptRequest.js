const { decrypt } = require("../utils/crypto");

function decryptRequest(req, res, next) {
  try {
    // Client must send: { "data": "encryptedString" }
    const encryptedData = req.body.data;

    if (!encryptedData) {
      return res.status(400).json({
        success: false,
        message: "Encrypted data not found",
      });
    }

    // 1. Decrypt the incoming encrypted text
    const decryptedText = decrypt(encryptedData);

    // 2. Convert decrypted JSON string → JS object
    const parsedBody = JSON.parse(decryptedText);

    // 3. Replace req.body with actual data
    req.body = parsedBody;

    next(); // Moving to next middleware / controller
  } catch (err) {
    console.error("Decryption error:", err.message);

    return res.status(400).json({
      success: false,
      message: "Invalid encrypted data",
    });
  }
}

module.exports = decryptRequest;
