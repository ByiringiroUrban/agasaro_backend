import { app } from "./app";
import { env } from "./config/env";
import { prisma } from "./db/prisma";

const bootstrap = async (): Promise<void> => {
  try {
    await prisma.$connect();

    app.listen(env.PORT, () => {
      console.log(`Server started on http://localhost:${env.PORT}`);
      console.log(`Swagger docs available at http://localhost:${env.PORT}/api-docs`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    await prisma.$disconnect();
    process.exit(1);
  }
};

void bootstrap();
