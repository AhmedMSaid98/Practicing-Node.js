import { prisma } from "../src/libs/prisma";
async function main() {
    console.log("🌱 Seeding database...");

    const users = [];

    for (let i = 1; i <= 50; i++) {
        users.push({
            email: `ahmedSaid${i}@gmail.com`,
            fullName: `Ahmed Said${i}`,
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
