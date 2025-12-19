import { PrismaClient } from "../../generated/prisma/client";
import { prisma } from "../../libs/prisma";
import resTransformer from "../response/res-transformer";
import { genericGetByConstrain } from "./GenericGetByConstrain";

export async function updateWithOneConstrain(
    model: keyof PrismaClient,
    data: object,
    where: Record<string, any> | Record<string, any>[],
    unique: Record<string, any> | Record<string, any>[],
    select: Record<string, any>,
    findFailureMessage: string,
    noChangesMessage: string,
    existsFailureMessage: string,
    updateFailureMessage: string,
    successMessage: string
) {
    console.log(`Executing find unique service helper function for model: ${model.toString}`);
    const exists = await genericGetByConstrain(model, where, select, findFailureMessage);
    if (!exists.success) {
        return exists;
    }

    const existingRecord = exists.data;

    // Clean undefined fields
    const cleanData = Object.fromEntries(Object.entries(data).filter(([key, v]) => v !== undefined && v !== existingRecord[key]));
    const noChanges = Object.entries(cleanData).every(([key, value]) => {
        const oldVal = (existingRecord as any)[key];
        if (oldVal instanceof Date) {
            return new Date(oldVal).toISOString().slice(0, 10) === new Date(value).toISOString().slice(0, 10);
        }
        return oldVal === value;
    });

    if (noChanges) {
        return resTransformer(false, 201, `No changes detected on ${model.toString()}`, noChangesMessage);
    }

    const uniqueList = Array.isArray(unique) ? unique : [unique];
    for (const uniqueCondition of uniqueList) {
        const uniqueCheck = await genericGetByConstrain(model, uniqueCondition, select, existsFailureMessage);
        if (uniqueCheck.success && uniqueCheck.data && uniqueCheck.data.id !== (existingRecord as any).id) {
            return resTransformer(false, 400, `${model.toString()} ${unique} already exists`, existsFailureMessage);
        }
    }

    const updated = await (prisma as any)[model].update({ where, data, select });
    if (!updated) {
        return resTransformer(false, 400, `Failed to update ${model.toString} with id:${JSON.stringify(where)}`, updateFailureMessage);
    }
    return resTransformer(true, 200, `${model.toString()} with id: ${JSON.stringify(where)} updated successfully`, successMessage, updated);
}
