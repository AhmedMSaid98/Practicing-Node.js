//? What is hashing
// Is turning data into fixed lenght string called hash & can`t be reversed or decrypted

//* Options to hash with
/**
 * 1- bcrypt (most common)
 *  why:
 *      Slow -> protects against brute-force
 *      Has built-in salt -> no need to generate salt manually
 *      Easy to use
 *
 * 2- Argon2 (Best modern choice)
 *  why:
 *      Stronger protection against GPU attacks
 *      Slower and more configurable
 *      Used in modern systems
 *
 * 3- PBKDF2 (Buil-in Node.js crypto)
 *  why:
 *      Comes with Node.js, no external library
 *      Used by AWS, OpenSSL, some enterprise systems
 */
