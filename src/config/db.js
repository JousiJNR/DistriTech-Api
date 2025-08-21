// src/config/db.js
import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  port: 3306,
  database: "distritech_api"
});

// Hacer que la conexión use promesas
const db = connection.promise();

db.connect()
  .then(() => console.log("Conexión exitosa a la base de datos."))
  .catch((err) => console.error("Error al conectar a la base de datos:", err));

export default db;
