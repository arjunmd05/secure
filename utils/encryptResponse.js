const { encrypt } = require("./crypto");

function encryptResponse(res, data) {
  try {
    // Convert object → string → encrypt
    const encryptedData = encrypt(JSON.stringify(data));

    return res.json({
      data: encryptedData,
    });
  } catch (err) {
    console.error("Response encryption error:", err.message);

    return res.status(500).json({
      success: false,
      message: "Encryption error",
    });
  }
}

module.exports = encryptResponse;
