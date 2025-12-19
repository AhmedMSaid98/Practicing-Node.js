//? Prisma installation
/**
 * To start prisma in your project you gonna need to install prisma and @prisma/client
 * To initiat prisma you gonna need to run npx prisma init to create prisma file with schema
 */

//? Prisma settings for splitting models from schema.prisma
/**
 * To make the models separate from the schema you make all models.prisma in the same file of prisma
 * then and add this
 * "prisma": {
 *   "schema": "./prisma"
 * },
 * in the package.json to generate prisma right when running npx prisma generate
 * or instead of adding to package.json you gonna still need the previewFeatures
 * then run npx prisma generate --schema ./prisma
 * and for apply the models into the database run npx prisma db push --schema ./prisma
 * you can add those commands in the script in package.json
 */
