const crypto = require("crypto");

/**
 * Encrypt data using recipient's public key
 */
function encryptWithPublicKey(data, publicKey) {
    return crypto.publicEncrypt(
        publicKey,
        Buffer.from(data, "utf8")
    ).toString("base64");
}

/**
 * Decrypt data using user's private key
 */
function decryptWithPrivateKey(encryptedData, privateKey) {
    return crypto.privateDecrypt(
        privateKey,
        Buffer.from(encryptedData, "base64")
    ).toString("utf8");
}

/**
 * Create digital signature
 */
function signData(data, privateKey) {
    const sign = crypto.createSign("SHA256");
    sign.update(data);
    sign.end();

    return sign.sign(privateKey, "base64");
}

/**
 * Verify digital signature
 */
function verifySignature(data, signature, publicKey) {
    const verify = crypto.createVerify("SHA256");
    verify.update(data);
    verify.end();

    return verify.verify(
        publicKey,
        signature,
        "base64"
    );
}

module.exports = {
    encryptWithPublicKey,
    decryptWithPrivateKey,
    signData,
    verifySignature
};