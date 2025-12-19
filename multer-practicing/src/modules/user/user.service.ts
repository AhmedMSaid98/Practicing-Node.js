import { IUserCreate } from "./user.validation";

export async function createUser(data: IUserCreate) {
    try {
        const { email, fullName, image, password } = data;
    } catch (error) {
        console.log("Something went wrong while executing create user: ", error);
    }
}
