import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent /'database.db'

def get_connection():
    connetion = sqlite3.connect(DB_PATH)
    connetion.row_factory = sqlite3.Row
    return connetion

def init_db():
    connection = get_connection()
    
    try:
        connection.execute("""CREATE TABLE IF NOT EXISTS tarefas(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        completa INTEGER NOT NULL DEFAULT 0,
        criacao TEXT DEFAULT CURRENT_TIMESTAMP
        )""")
        connection.commit()
    finally:
        connection.close()
