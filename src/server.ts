import { app } from "./app";
import { env } from "./config/env";
import { prisma } from "./db/prisma";

const bootstrap = async (): Promise<void> => {
  try {
    await prisma.$connect();
    console.log("Database connected successfully");

    app.listen(env.PORT, () => {
      console.log(`Server started on http://localhost:${env.PORT}`);
      console.log(`Swagger docs available at http://localhost:${env.PORT}/api-docs`);
    });
  } catch (error) {
    console.error("Database connection failed — server not started");
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  }
};

void bootstrap();
