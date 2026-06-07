const crypto = require("crypto");

function encryptMessage(message, key) {
    const iv = crypto.randomBytes(16);

    const cipher = crypto.createCipheriv(
        "aes-256-gcm",
        key,
        iv
    );

    let encrypted =
        cipher.update(message, "utf8", "hex");

    encrypted += cipher.final("hex");

    const tag = cipher.getAuthTag();
    function decryptMessage(
    encrypted,
    key,
    ivHex,
    tagHex
) {
    const decipher =
        crypto.createDecipheriv(
            "aes-256-gcm",
            key,
            Buffer.from(ivHex, "hex")
        );

    decipher.setAuthTag(
        Buffer.from(tagHex, "hex")
    );

    let decrypted =
        decipher.update(
            encrypted,
            "hex",
            "utf8"
        );

    decrypted += decipher.final("utf8");

    return decrypted;
}

module.exports = {
    encryptMessage,
    decryptMessage
};
    return {
        encrypted,
        iv: iv.toString("hex"),
        tag: tag.toString("hex")
    };
}