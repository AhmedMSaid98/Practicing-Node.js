import { PrismaClient } from "../../generated/prisma/client";
import { prisma } from "../../libs/prisma";
import resTransformer from "../response/res-transformer";
import { genericGetByConstrain } from "./GenericGetByConstrain";

/**
 * Fetches records from the database
 * @param model - The Prisma model name (e.g. "user", "post")
 * @param whereQuery - Filter conditions for searching records
 * @param selectQuery - Fields to be returned from the model
 * @param existMessage - Message shown when constrain found
 * @param SCMessage - Message shown when records are successfully retrieved
 * @param CFMessage - Message shown when something went wrong while creating
 */

export async function genericCreateService(
    model: keyof PrismaClient,
    whereQuery: Record<string, any> | Record<string, any>[],
    data: Record<string, any>,
    selectQuery: Record<string, any>,
    existMessage: string,
    CFMessage: string,
    SCMessage: string
) {
    console.log(`Executing create service helper function for model: ${model.toString}`);

    const whereConditions = Array.isArray(whereQuery) ? whereQuery : [whereQuery];

    for (const condition of whereConditions) {
        const exists = await genericGetByConstrain(model, condition, selectQuery);
        if (exists.success) {
            return resTransformer(false, 400, `${model.toString()} ${condition} already exists`, existMessage);
        }
    }

    const create = await (prisma as any)[model].create({ data, selectQuery });
    if (!create) {
        return resTransformer(false, 400, `Failed to create new ${model.toString()}`, CFMessage);
    }
    return resTransformer(true, 200, `New ${model.toString()} created successfully`, SCMessage, create);
}
