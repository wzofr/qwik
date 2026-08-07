
# QWIK | Add custom subtitles to your short videos

<p align="center">
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Redis-DC382D?style=flat&logo=redis&logoColor=white" alt="Redis" />
  <img src="https://img.shields.io/badge/version-0.0.1-red" alt="Version" />
</p>

## How to Run

1. Clone the repository:
```bash
git clone https://github.com/wzofr/qwik
cd qwik
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the frontend, backend, and the export microservice concurrently:
```bash
pnpm run:dev && pnpm run:vite && pnpm run:ms
```

## Environment Variables

The frontend, backend, and microservice each require their own `.env` file. You can find the required variables in the `.env.example` file located in each respective directory.