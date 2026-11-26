import mongoose from "mongoose";

async function dbConnect() {
  await mongoose.connect(process.env.DB_CONNECTION_STRING);
  console.log("Conexão com o MongoDB estabelecida com sucesso!");
  return mongoose.connection;
}

export default dbConnect;
