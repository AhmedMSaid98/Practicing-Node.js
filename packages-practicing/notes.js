//? installing packages
/**
 * When setting up your package.json while running npm i(install) [name_of_package]
 * there is two parts in the installation
 *
 * First part is the production level:
 *  this will be installed when the application is in the production level and this means all packages
 *  in it is necessary to run the production application
 *
 * Example:
 *      your TypeScript files is just the code that checks the types and catch errors within the code
 *      however the actual code is running in javascript because node.js is a runtime environment that allows
 *      execute JavaScript code outside web development
 *
 * Second part is the dev(development) level:
 *  this will be only installed while development level of code so this will be larger in the image of files
 *  to keep the production level clean from overloading with packages that won`t be used
 *
 * Example:
 *      all TypeScript packages is a dev only level because it won`t run in the production level
 */

//? Dev packages
/**
 * @types/express
 * nodemon
 * @types/jsonwebtoken
 * @types/multer (if needed by certain versions)
 * typescript
 * @types/cors
 * @types/express-rate-limit (if needed by certain versions)
 * @types/redis (if needed by certain versions)
 * @types/express-http-proxy
 * @types/joi (if needed by certain versions)
 * prisma
 */

//? production packages
/**
 * bcryptjs/ argon2 (used for hashing)
 * dotenv (used for .env files)
 * mongoose (database)
 * express (server minimal framework)
 * jsonwebtoken
 * multer
 * cloudinary
 * socket.io
 * @apollo/server
 * graphql
 * graphql-tag
 * cors
 * express-rate-limit
 * redis
 * ioredis
 * rate-limit-redis
 * express-http-proxy
 * helmet
 * winston
 * joi
 * rate-limiter-flexible
 * amqplib
 * @prisma/client
 * zods
 */
