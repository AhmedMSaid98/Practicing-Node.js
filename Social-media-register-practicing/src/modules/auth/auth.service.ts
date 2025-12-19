import { prisma } from "../../libs/prisma";

type OAuthPayload = {
    provider: string;
    providerId: string;
    email?: string;
    name?: string;
    picture?: string;
    accessToken?: string;
    refreshToken?: string;
};

export async function createOrGetUserFromOAuth(payload: OAuthPayload) {
    const { provider, providerId, email, name, picture, accessToken, refreshToken } = payload;

    // 1. try to find SocialAccount
    let social = await prisma.socialAccount.findUnique({
        where: { provider_providerId: { provider, providerId } as any }, // composite unique
    });

    if (social) {
        // update tokens optionally
        await prisma.socialAccount.update({
            where: { id: social.id },
            data: { accessToken: accessToken ?? null, refreshToken: refreshToken ?? null },
        });
        return prisma.user.findUnique({ where: { id: social.userId } });
    }

    // 2. If not, try to find user by email
    let user = null;
    if (email) {
        user = await prisma.user.findUnique({ where: { email } });
    }

    // 3. If user doesn't exist, create
    if (!user) {
        user = await prisma.user.create({
            data: {
                email: email ?? `${provider}-${providerId}@no-email.local`,
                name: name ?? null,
                picture: picture ?? null,
            },
        });
    }

    // 4. Create social account linking to user
    await prisma.socialAccount.create({
        data: {
            provider: provider ?? null,
            providerId: providerId ?? null,
            accessToken: accessToken ?? null,
            refreshToken: refreshToken ?? null,
            userId: user.id,
        },
    });

    return user;
}
