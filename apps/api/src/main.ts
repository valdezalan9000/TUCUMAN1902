import app from "./app";
import { connectDB } from "./config/connectDb";
import { loadEnv } from "./config/env";

const env = loadEnv();

async function startServer() {
  await connectDB();
  app.listen(env.PORT, () => {
    console.log(`Server corriendo en el puerto ${env.PORT}`);
  });
}

startServer().catch((error) => {
  console.error("No se pudo iniciar el servidor", error);
  process.exit(1);
});
