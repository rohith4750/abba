# Abba Emi Ruchi Andi - Next.js & PostgreSQL Database Setup

This folder contains the database schema definitions and configurations for the **Abba Emi Ruchi Andi** cloud kitchen backend, managed using **Prisma ORM** and **PostgreSQL**.

## Tech Stack
- **ORM Layer**: Prisma ORM
- **Database**: PostgreSQL (Relational)

## Setup Steps

### 1. Database Configuration
1. Install PostgreSQL on your server or local environment.
2. Create a database named `abba_emi_ruchi`.
3. Copy the `.env.example` file to `.env` in this directory:
   ```bash
   cp .env.example .env
   ```
4. Replace `YOUR_PASSWORD` with your PostgreSQL password inside `.env`.

### 2. Install Prisma CLI
Run the following inside this directory or parent directory:
```bash
npm install prisma --save-dev
npm install @prisma/client
```

### 3. Generate Database Tables & Run Migrations
Run the migration command to map the `schema.prisma` configuration to your PostgreSQL database, creating SQL tables and migrations automatically:
```bash
npx prisma migrate dev --name init
```

This will:
- Parse `prisma/schema.prisma`.
- Generate tables (`users`, `categories`, `products`, `product_variants`, `orders`, `order_items`, `addresses`, `reviews`) inside the PostgreSQL database.
- Create local migration scripts inside `prisma/migrations/`.
- Generate the typescript type-safe client library.
