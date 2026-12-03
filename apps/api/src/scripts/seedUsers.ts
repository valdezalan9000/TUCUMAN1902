import bcrypt from "bcrypt";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { USER_ROLE, UserModel } from "../models/user.model";

dotenv.config();

function readRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Falta ${name} en el archivo .env`);
  }
  return value;
}

async function seedUsers() {
  try {
    const mongoUri = readRequiredEnv("MONGO_URI");
    const adminEmail = readRequiredEnv("ADMIN_EMAIL").toLowerCase();
    const adminPassword = readRequiredEnv("ADMIN_PASSWORD");
    const adminName = readRequiredEnv("ADMIN_NAME");
    const adminLastname = readRequiredEnv("ADMIN_LASTNAME");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) {
      throw new Error("ADMIN_EMAIL no es un correo válido");
    }
    if (adminPassword.length < 8) {
      throw new Error("ADMIN_PASSWORD debe tener al menos 8 caracteres");
    }

    await mongoose.connect(mongoUri);

    const passwordHashed = await bcrypt.hash(adminPassword, 10);
    await UserModel.findOneAndUpdate(
      { email: adminEmail },
      {
        name: adminName,
        lastname: adminLastname,
        email: adminEmail,
        password: passwordHashed,
        role: USER_ROLE.ADMIN,
        active: true,
      },
      { upsert: true, runValidators: true },
    );

    console.log(`Administrador creado o actualizado: ${adminEmail}`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedUsers();
