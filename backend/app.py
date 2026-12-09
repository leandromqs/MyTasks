from flask import Flask, request, jsonify
from flask_cors import CORS
from database import get_connection, init_db

app = Flask(__name__)
CORS(app, resources={
    r'/api/*': {'origens':'http://localhost:5173'}
    })

# Adição de novas tarefas 'POST'
# Visualização de  tarefas 'GET'
# Atualixação detarefas 'PATCH'
# Deleção de tarefas de tarefas 'DELETE'

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    connection = get_connection()

    try: 
        rows = connection.execute(
            'SELECT id, titulo, completa, criacao FROM tarefas'
        ).fetchall()
        
        tarefas = [
            {
                'id': row['id'],
                'titulo': row['titulo'],
                'completa': bool(row['completa']),
                'criada': row['criada']
            }
        for row in rows
        ]
        return jsonify(tarefas)
    finally:
        connection.close()


if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)