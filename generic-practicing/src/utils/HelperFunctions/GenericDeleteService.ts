import { PrismaClient } from "../../generated/prisma/client";
import { prisma } from "../../libs/prisma";
import resTransformer from "../response/res-transformer";

/**
 * Fetches records from the database
 * @param model - The Prisma model name (e.g. "user", "post")
 * @param whereQuery - Filter conditions for searching records
 * @param selectQuery - Fields to be returned from the model
 * @param DFMessage - Message shown when no records are found
 * @param SCMessage - Message shown when records are successfully retrieved
 */

export async function genericDeleteService(
    model: keyof PrismaClient,
    whereQuery: Record<string, any>,
    selectQuery: Record<string, any>,
    DFMessage: string,
    SCMessage: string
) {
    console.log(`Executing delete service helper function for model: ${model.toString}`);

    const deleted = await (prisma as any)[model].delete({ whereQuery, selectQuery });
    if (!deleted) {
        return resTransformer(false, 400, `Failed to delete ${model.toString()} with id: ${JSON.stringify(whereQuery)}`, DFMessage);
    }
    return resTransformer(true, 200, `${model.toString()} with id: ${JSON.stringify(whereQuery)} deleted successfully`, SCMessage, deleted);
}
