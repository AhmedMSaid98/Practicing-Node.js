import { PrismaClient } from "../../generated/prisma/client";
import { prisma } from "../../libs/prisma";
import resTransformer from "../response/res-transformer";

/**
 * Fetches records from the database
 * @param model - The Prisma model name (e.g. "user", "post")
 * @param whereQuery - Filter conditions for searching records
 * @param selectQuery - Fields to be returned from the model
 * @param NFErrorMessage - Message shown when no records are found
 * @param SCMessage - Message shown when records are successfully retrieved
 */

export async function genericGetByConstrain(
    model: keyof PrismaClient,
    whereQuery: Record<string, any> | Record<string, any>[],
    selectQuery: Record<string, any>,
    NFErrorMessage?: string,
    SCMessage?: string
) {
    console.log(`Executing find unique service helper function for model: ${model.toString()}`);

    const exists = await (prisma as any)[model].findUnique({ whereQuery, selectQuery });
    if (!exists) {
        return resTransformer(false, 404, `${model.toString()} with constrain: ${JSON.stringify(whereQuery)} not found`, NFErrorMessage!);
    }
    return resTransformer(true, 200, `${model.toString()} with constrain: ${JSON.stringify(whereQuery)} found successfully`, SCMessage!, exists);
}
