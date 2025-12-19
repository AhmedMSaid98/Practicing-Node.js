import z, { ZodError } from "zod";

//? Initializing the schema
/**
 * in case of making a dto to use it for custom code you need to create a const of [dto_name] then z.object
 * in case you validating an object of table
 * for each field you can validate and add the constrains to that field
 * and after recieving the values from the code you can parse or safeParse to get the values you need
 */
const User = z.object({
    name: z.string().min(3, { error: "Minimum characters is 3" }),
    email: z.email(),
});

//? Receiving data
const input = {
    name: "12",
    email: "difnoisdnf@gmail.com",
};

//? Validating data
/**
 * after getting data you gonna need to check if the data is in correct form or not
 * to avoid throwing errors you can use try and catch block and use parse method to the input data
 * instead of that you can use safeParse that gives you the success, data that is validated , errors if happened
 */
const { success, data, error } = User.safeParse(input);

if (!success) {
    console.log(
        "1st Error result type:\n",
        JSON.parse(error.message).map((error: ZodError) => error.message)
    );
    console.log("2nd Error result type:\n", z.prettifyError(error));
    console.log("3rd Error result type:\n", z.flattenError(error));
    console.log("4th Error result type:\n", typeof z.prettifyError(error));
    console.log("5th Error result type:\n", z.treeifyError(error));
} else {
    console.log(data);
}
