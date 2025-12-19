import bycrypt from "bcrypt";
import argon2 from "argon2";
import crypto from "crypto";

//* bcrypt hashing
console.time("password1");
const password = "ahmed1 said";
const passwordWithNoSpaces = password.split(" ").join("");

const hashedPassword = await bycrypt.hash(passwordWithNoSpaces, 10);
console.log(hashedPassword);

const verifyPassword1 = await bycrypt.compare(passwordWithNoSpaces, hashedPassword);
console.log(verifyPassword1);
console.timeEnd("password1");
//* argon2 hashing
console.time("password2");
const password2 = "ahmed1 said";
const password2WithNoSpaces = password2.split(" ").join("");

const hashedPassword2 = await argon2.hash(password2WithNoSpaces, 10);
console.log(hashedPassword2);

const verifyPassword2 = await argon2.verify(hashedPassword2, password2WithNoSpaces);
console.log(verifyPassword2);
console.timeEnd("password2");

//* PBDKF2 hashing
console.time("password3");
function hashPassword(password) {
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

function verifyPassword(password, hashed) {
    const [salt, originalHash] = hashed.split(":");

    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, "sha512").toString("hex");

    return hash === originalHash;
}

const password3 = "ahmed1 said";
const password3WithNoSpaces = password3.split(" ").join("");

const hashedPassword3 = hashPassword(password3WithNoSpaces);
console.log(hashedPassword3);

const verifyPassword3 = verifyPassword(password3WithNoSpaces, hashedPassword3);
console.log(verifyPassword3);
console.timeEnd("password3");
