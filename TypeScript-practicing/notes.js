//? TypeScript startup
/**
 * To start a typeScript project you gonna need to initiate package.json
 * you gonna need to run npm init -y
 * then you gonna need to install typescript package
 * then you gonna need to run npx tsc --init
 * this will give you the tsconfig.json file to make your configurations for the typescript
 */

//? TypeScipt configurations
/**
 * in the tsconfig.json this will be the base for your typescript
 * you gonna need to adjust the rootDir (main files working with the typeScript) and the outDir (will be the output of the typeScript to javaScript)
 * "rootDir": "./src",
 * "outDir": "./dist",
 * for the environment settings this will affect how typeScript gonna be handled will coding
 * main settings you gonna need in the file with other things that already in the tsconfig
 * "ignoreDeprecations": "6.0",
 * "module": "commonjs",
 * "target": "es2020",
 * "lib": ["es2020"],
 * "verbatimModuleSyntax": false,
 * "esModuleInterop": true,
 * "moduleResolution": "node"
 * "include": ["src\**\*"], (switch \ to /)
 * "exclude": ["node_modules", "dist"] (and other files that you want to be excluded)
 */

//? TypeScipt builds
/**
 * to run ts files you gonna need to build the ts files
 * you can run npx tsc to build the ts files into dist for js files
 * then you can run node dist/[name_of_file].js
 * or make it as scripts in the package.json
 */
