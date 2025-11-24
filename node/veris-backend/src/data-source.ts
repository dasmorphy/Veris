import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "oracle",
  host: "localhost",
  port: 1521,
  database: "VERIS",
  username: "system",
  password: "oracle",
  synchronize: true,
  logging: true,
  entities: ["src/models/*.ts"]
});
