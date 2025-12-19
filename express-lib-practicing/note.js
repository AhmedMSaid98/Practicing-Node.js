//? Express
/**
 * express.js is the most popular HTTP server framework for Node.js
 * it creates REST APIs, Web servers, backends, routing systems, middleware pipelines
 */

//? express functions
/**
 * to declare the server app you gonna need this line
 * const app = express();
 * with this app instance you have multi methods to use
 * like app.listen method that starts the server to interact with endpoints
 * app.use that have many methods to use like middleware and making pipelines to chain how the server works
 * for CRUD systems
 * -> app.METHOD(PATH, HANDLER)
 */

//? Code Architecture
/**
 * as previews you gonna need to start with the init as you work as js or ts
 * then you have the src file that holds every thing that works for the server
 * any other settings or configurations holds it in the main file to be global
 */

//? src file
/**
 * the most common files you gonna add as follows [you have the option to rename it as you want]
 * src/
 *   │
 *   ├─ controllers/
 *   ├─ services/
 *   ├─ repositories/   (optional, if using DB layer)
 *   ├─ models/         (Prisma, Mongoose, etc.)
 *   ├─ routes/
 *   ├─ middlewares/
 *   ├─ utils/          (small, stateless helper functions)
 *   ├─ config/
 *   └─ app.ts          (or server.ts)
 * ________________________________________
 * other choice:
 * src/
 *  ├─ config
 *  ├─ lib                      (reusable modules or libraries)
 *  ├─ middleware
 *  ├─ modules/
 *  |   [main_models_name]/     (this holds the controllers, services, routes and validation foreach model individually)
 *  ├─ utils
 *  └─ app.ts                   (or server.ts)
 * and you have the choice to add models file that holds the tables or if you using prisma it will have it`s own file
 */
