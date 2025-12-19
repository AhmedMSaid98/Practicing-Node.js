import { prisma } from "../src/lib/prisma";
async function main() {
    console.log("🌱 Seeding database...");

    const users = [];

    for (let i = 1; i <= 30; i++) {
        users.push({
            email: `isadbu${i}fia@gmail.com`,
            firstName: `aisu${i}dbf`,
            lastName: "iuasbdiuf",
            password: "aosidnfoiaghw",
        });
    }

    await prisma.user.createMany({
        data: users,
        skipDuplicates: true,
    });

    console.log("🌱 Seeding finished!");
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (error) => {
        console.error("Seeder Error:", error);
        await prisma.$disconnect();
        process.exit(1);
    });
