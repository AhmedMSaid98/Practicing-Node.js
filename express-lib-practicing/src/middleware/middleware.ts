import { Request, Response, NextFunction } from "express";

//? Declaring the middleware
/**
 * to make a custom middleware you can make it in the server level but this has a bad design
 * the better approach is to make a function with this middleware to reuse it anywhere
 */

//? Middleware params
/**
 * the most common params for the middleware
 * 1st -> request is what you may get from the request whatever it is to be validated
 * 2nd -> response and this what you gonna send back to the client
 * 3rd -> next is to tell the function that it`s safe to continue to the next middleware or route
 */

//? Middleware function
/**
 * the most use of middleware is to config something that will be used in every endpoint
 * and to better design your code make it in the middleware instead a validation in your buisness logic
 * this will help concentrate the code functions into smaller code that can be reused or modified
 */

export function middleware(req: Request, res: Response, next: NextFunction) {
    console.log("✅ 1st middleware is being hit successfully !!");
    next();
}
