# Practicing Projects Workspace

This repository is a personal collection of small practice projects and experiments (mostly Node.js / TypeScript). Each top-level folder is typically a standalone project you can open, install, and run independently.

## Table of contents

-   [Repository overview](#repository-overview)
-   [Prerequisites](#prerequisites)
-   [Quick start](#quick-start)
-   [How projects are organized](#how-projects-are-organized)
-   [Common tasks](#common-tasks)
-   [Environment & secrets](#environment--secrets)
-   [Contributing / Notes](#contributing--notes)
-   [License](#license)

## Repository overview

-   Root contains workspace-wide files such as `README.md` and `.gitignore`.
-   Each practice project lives in its own folder, for example `auth-practicing`, `multer-practicing`, `Prisma-practicing`, and so on.

## Prerequisites

-   Node.js (LTS recommended)
-   npm or yarn
-   (Optional) Docker and a database for projects that use Prisma or other DBs

## Quick start

1. Open a project folder, for example:

```bash
cd auth-practicing
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Check `package.json` for available scripts and run the development server:

```bash
npm run dev
# or
npm start
```

## How projects are organized

Typical contents of a project folder:

-   `package.json` — project metadata and scripts
-   `tsconfig.json` — TypeScript config (if using TS)
-   `prisma/` — Prisma schema and seeds (if present)
-   `src/` — source code
-   `generated/` or `generated/prisma/` — generated clients or artifacts

Examples of top-level project folders in this workspace:

-   `auth-practicing` — Authentication examples (Prisma, JWT, password hashing).
-   `multer-practicing` — File upload and middleware examples using Multer.
-   `Prisma-practicing`, `Prisma-CRUD-practicing`, `generic-practicing` — Prisma schema and CRUD examples.
-   `Social-media-register-practicing` — Social auth strategies (Google, GitHub, Facebook) and Passport integration.
-   `logger-practicing`, `TypeScript-practicing`, `JavaScript-practicing`, `swagger-practicing`, `zod-practicing` — Small practice projects demonstrating logging, TypeScript basics, plain JS, Swagger, and Zod respectively.

If a project uses a database, review its `prisma/schema.prisma` and `prisma/seed.ts` before running migrations.

## Common tasks

-   Install dependencies: `npm install` (inside a project folder).
-   Run development server: `npm run dev` or `npm start` (depends on project).
-   Build TypeScript: `npm run build` (if provided).
-   Run tests: `npm test` (if provided).

## Environment & secrets

-   Do not commit secrets or local environment files. The repository-level `.gitignore` is configured to ignore `node_modules`, `.env`, generated folders, and common local artifacts.
-   Keep sensitive values in a local `.env` and never push them to remote.

## Contributing / Notes

-   This workspace is primarily for private practice. If you'd like, I can:
    -   generate a `README.md` inside each project with exact run/migrate/seed commands, or
    -   produce a flat file list or JSON manifest of all files.
-   If you want to publish a specific project, extract it into its own repository and remove unrelated practice folders.

## License

No license is included by default. Add a `LICENSE` file at the root if you want to set one.

---

If you'd like a different README format (per-project READMEs, flat file list, or JSON), tell me which option and I'll generate it.

# Workspace file list

This README documents all files and folders currently present in this workspace (generated automatically).

Top-level structure

-   .gitignore
-   README.md
-   packages-practicing/
    -   dev_packages.txt
    -   notes.js
    -   production_packages.txt
-   zod-practicing/
    -   notes.js
    -   package.json
    -   package-lock.json
    -   tsconfig.json
    -   src/
        -   zod.ts
-   TypeScript-practicing/
    -   notes.js
    -   package.json
    -   tsconfig.json
    -   src/
        -   server.ts
    -   package-lock.json
-   swagger-practicing/
    -   package.json
    -   tsconfig.json
    -   package-lock.json
    -   src/
        -   server.ts
        -   utils/
            -   swagger/
                -   getUser.ts
                -   schema.ts
-   Social-media-register-practicing/
    -   .gitignore
    -   package.json
    -   package-lock.json
    -   tsconfig.json
    -   prisma.config.ts
    -   prisma/
        -   schema.prisma
        -   models/
            -   SocialAccount.prisma
            -   User.prisma
    -   src/
        -   server.ts
        -   libs/
            -   passport.ts
            -   prisma.ts
        -   utils/
            -   constants.ts
            -   jwt.ts
        -   modules/
            -   auth/
                -   index.ts
                -   auth.controller.ts
                -   auth.routes.ts
                -   auth.service.ts
                -   auth.validation.ts
                -   strategies/
                    -   facebook.ts
                    -   github.ts
                    -   google.ts
-   Prisma-practicing/
    -   .gitignore
    -   package.json
    -   package-lock.json
    -   notes.js
    -   tsconfig.json
    -   prisma.config.ts
    -   prisma/
        -   schema.prisma
        -   user.prisma
    -   src/
        -   server.ts
-   Prisma-CRUD-practicing/
    -   notes.js
    -   package.json
    -   package-lock.json
    -   tsconfig.json
    -   prisma.config.ts
    -   prisma/
        -   schema.prisma
        -   seed.ts
        -   models/
            -   user.prisma
    -   src/
        -   server.ts
        -   lib/
            -   prisma.ts
        -   modules/
            -   users/
                -   users.controller.ts
                -   users.routes.ts
                -   users.service.ts
                -   users.validation.ts
-   password-hashing-practicing/
    -   notes.js
    -   package.json
    -   test.js
-   multer-practicing/
    -   .gitignore
    -   package.json
    -   package-lock.json
    -   tsconfig.json
    -   prisma.config.ts
    -   prisma/
        -   schema.prisma
        -   models/
            -   image.prisma
            -   user.prisma
    -   src/
        -   server.ts
        -   libs/
            -   GenericHandleFilesMiddleware.ts
            -   multer-upload.ts
            -   prisma.ts
        -   modules/
        -   types/
        -   utils/
        -   modules/user/
            -   user.controller.ts
            -   user.routes.ts
            -   user.service.ts
            -   user.validation.ts
-   logger-practicing/
    -   package.json
    -   tsconfig.json
    -   package-lock.json
    -   src/
        -   server.ts
        -   libs/
            -   logger.ts
    -   logs/
-   JavaScript-practicing/
    -   notes.js
    -   package.json
    -   src/
        -   server.js
-   generic-practicing/
    -   notes.ts
    -   package.json
    -   tsconfig.json
    -   package-lock.json
    -   prisma.config.ts
    -   prisma/
        -   schema.prisma
        -   seed.ts
    -   src/
        -   server.ts
        -   generated/
        -   libs/
            -   prisma.ts
        -   utils/
            -   HelperFunctions/
                -   GenericCreateService.ts
                -   GenericDeleteService.ts
                -   GenericGetAllService.ts
                -   GenericGetByConstrain.ts
                -   GenericUpdateService.ts
            -   response/
                -   paginated-res-transformer.ts
                -   res-transformer.ts
    -   .gitignore
-   express-lib-practicing/
    -   note.js
    -   package.json
    -   tsconfig.json
    -   package-lock.json
    -   src/
        -   server.ts
        -   lib/
            -   app.ts
        -   middleware/
            -   middleware.ts
-   auth-practicing/
    -   notes.js
    -   package.json
    -   package-lock.json
    -   tsconfig.json
    -   prisma.config.ts
    -   prisma/
        -   schema.prisma
        -   seed.ts
        -   models/
            -   user.prisma
    -   src/
        -   server.ts
        -   lib/
            -   prisma.ts
        -   middleware/
            -   auth-middleware.ts
        -   modules/
            -   auth/
                -   auth.controller.ts
                -   auth.routes.ts
                -   auth.service.ts
                -   auth.validation.ts
        -   utils/
            -   generateToken.ts
            -   passwordHashing.ts

Notes

-   This file was generated from the current workspace file listing.
-   If you want a different format (flat list, JSON, or hyperlinks), tell me and I will update it.
