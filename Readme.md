# 🧭 Module 16: Prisma ORM Essentials

This module focuses on learning **Prisma ORM with PostgreSQL** and building a backend project using **TypeScript**, **Express**, and **Prisma** following a **modular architecture**.

---

## 📚 Learning Resources

### 📖 Official & Reference Docs

* Prisma Quickstart (PostgreSQL):
  [https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/postgresql](https://www.prisma.io/docs/getting-started/prisma-orm/quickstart/postgresql)

* Prisma Blog Server Resources:
  [https://github.com/Apollo-Level2-Web-Dev/prisma-blog-server/tree/main/resources](https://github.com/Apollo-Level2-Web-Dev/prisma-blog-server/tree/main/resources)

---

## 🧠 Database Design & Analysis Tools

* **Eraser** (Database & Table Analysis):
  [https://app.eraser.io/all](https://app.eraser.io/all)

* **Draw.io / Diagrams.net** (ERD Creation):
  [https://app.diagrams.net/](https://app.diagrams.net/)

### 🧩 Useful Shortcuts

* `Ctrl + D` → Duplicate element
* `Ctrl + Enter` → Insert new row
* Use tools to:

  * Analyze database tables
  * Define relationships
  * Create ERD diagrams

---

## 🏗️ Project Initialization Steps

### 1️⃣ Create Project Directory

```bash
mkdir project-name
cd project-name
```

### 2️⃣ Initialize Project

```bash
pnpm init
```

---

## ⚙️ TypeScript Setup

### Install TypeScript & Tools

```bash
pnpm add typescript tsx @types/node --save-dev
```

### Initialize TypeScript Config

```bash
npx tsc --init
```

---

## 🧬 Prisma Setup

### Install Prisma (Dev Dependency)

```bash
pnpm add prisma @types/node @types/pg --save-dev
```

### Install Prisma Client & Database Packages

```bash
pnpm add @prisma/client @prisma/adapter-pg pg dotenv
```

### Initialize Prisma

```bash
npx prisma init --datasource-provider postgresql --output ../generated/prisma
```

---

## 🌐 Express Setup

```bash
pnpm add express cors
```

---

## 🛠️ tsconfig.json Configuration

Update **`tsconfig.json`** with the following changes:

```json
{
  "compilerOptions": {
    "outDir": "./dist",
    "module": "esnext",
    "moduleResolution": "node",
    "esModuleInterop": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "src/generated/prisma"]
}
```

### Notes:

* Comment out `jsx` and `verbatimModuleSyntax`
* Enable `esModuleInterop`
* Ensure Prisma generated folder is excluded

---

## 🗄️ Database Configuration

* Use **PostgreSQL**
* Configure `.env` file with:

  * Database username
  * Password
  * Database name
* Connect Prisma to the database using `DATABASE_URL`

---

## 🧱 Prisma Schema Design Concepts

While writing `schema.prisma`, apply:

### 🔗 Relationships

* One-to-Many relation
* Self relation
* Foreign key relations (e.g., `postId` → `Post.id`)

### ⚡ Performance & Optimization

* Use `@@index` carefully
  ⚠️ More indexing = lower write performance
* Use `@@map` to control database table names

---

## 🔄 Prisma Migration & Generate

After finishing schema design:

```bash
npx prisma migrate dev
npx prisma generate
```

---

## 📁 Project Structure

```
src/
 ├── lib/
 │    └── prisma.ts
 ├── server.ts
 └── modules/
generated/
 └── prisma/
```

### Prisma Client Instance

Create Prisma instance inside:

```ts
src/lib/prisma.ts
```

---

## 🚀 Running the Server

### Development Server

```bash
npx tsx watch src/server.ts
```

---

## 🧩 Architecture Pattern

* Modular backend architecture
* Separate folders for:

  * Routes
  * Controllers
  * Services
  * Database logic
* Clean separation of concerns

---

## ✅ Key Learning Outcomes

* Prisma ORM fundamentals
* PostgreSQL integration
* Database relationships & ERD design
* TypeScript backend setup
* Modular Express architecture
* Prisma migration & client usage

---

## 👨‍💻 Author

**Abdul Mazid Akash**

Beginner Backend Developer

Learning Prisma, Databases & Backend Architecture 🚀

