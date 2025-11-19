// app/_lib/migrations.ts
import { execAll } from "./db";

export async function runMigrations() {
  const sql = [
    `
    CREATE TABLE IF NOT EXISTS categoria (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT NOT NULL
    );
    `,
    `
    CREATE TABLE IF NOT EXISTS tipo_pagrec (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT NOT NULL
    );
    `,
    `
    CREATE TABLE IF NOT EXISTS lancamento (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      data TEXT NOT NULL,
      valor REAL NOT NULL,
      categoria_id INTEGER NOT NULL,
      tipopagrec_id INTEGER NOT NULL,
      tipo TEXT NOT NULL,
      observacao TEXT,
      FOREIGN KEY(categoria_id) REFERENCES categoria(id),
      FOREIGN KEY(tipopagrec_id) REFERENCES tipo_pagrec(id)
    );
    `
  ];

  console.log("Executando migrations...");
  await execAll(sql);
  console.log("Migrations finalizadas.");
}
