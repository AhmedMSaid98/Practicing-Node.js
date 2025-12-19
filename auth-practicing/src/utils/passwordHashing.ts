import crypto from "crypto";
export function hashPassword(password: string) {
    const salt = crypto.randomBytes(16).toString("hex");

    const hash = crypto
        .pbkdf2Sync(
            password,
            salt,
            10000, // iterations
            64, // key lenght
            "sha512" // algorith
        )
        .toString("hex");

    return `${salt}:${hash}`;
}

export function verifyPassword(password: string, hashed: string) {
    const [salt, originalHash] = hashed.split(":");

    if (salt === undefined) {
        return false;
    }
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");

    return hash === originalHash;
}
