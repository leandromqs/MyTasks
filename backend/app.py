from flask import Flask, request, jsonify
from flask_cors import CORS
from database import get_connection, init_db

app = Flask(__name__)
CORS(app, resources={
    r'/api/*': {'origens':'http://localhost:5173'}
    })

# Atualixação de tarefas 'PATCH'
# Deleção de tarefas de tarefas 'DELETE'

@app.route('/api/tarefas', methods=['GET'])
def get_tarefas():
    connection = get_connection()

    try: 
        rows = connection.execute(
            'SELECT id, titulo, completa, datetime(criacao, "localtime") AS criacao FROM tarefas'
        ).fetchall()
        
        tarefas = [
            {
                'id': row['id'],
                'titulo': row['titulo'],
                'completa': bool(row['completa']),
                'criacao': row['criacao']
            }
        for row in rows
        ]
        return jsonify(tarefas)
    finally:
        connection.close()


@app.route('/api/tarefas', methods=['POST'])
def set_tarefas():
    data = request.get_json(silent=True) or {}
    titulo = data.get('titulo')

    if not isinstance (titulo, str) or not titulo.strip():
        return jsonify({'Error':'Titulo inválido.'}), 400

    connection = get_connection()

    try:
        cursor = connection.execute(
            'INSERT INTO tarefas (titulo) VALUES (?)',
            (titulo.strip(),)
        )

        connection.commit()

        return jsonify(
            {
                'id': cursor.lastrowid,
                'tittulo': titulo.strip(),
                'completa': False
            }
        ), 200
    finally:
        connection.close()

@app.route('/api/tarefas/<int:id>', methods=['PATCH'])
def update_tarefa(id):
    data = request.get_json(silent=True)

    if not isinstance (data, dict):
        return jsonify({'Error':'Corpo inválido'}), 400

    completa = data.get('completa')

    if not isinstance (completa, bool):
        return jsonify({'Error':'Valor de conclusão inválido'}), 400
    
    connection = get_connection()

    try:
        cursor = connection.execute(
            'UPDATE tarefas SET completa = ? WHERE id = ?',
            (completa, id,)
        )

        connection.commit()

        if cursor.rowcount == 0:
            return jsonify({'Error':'Não foi possível atualizar tarefa'}), 400

        return jsonify({
            'id': id,
            'completa': completa
        })
    finally:
        connection.close()

@app.route('/api/tarefas/<int:id>', methods=['DELETE'])
def delete_tarefa(id):
    connection = get_connection()

    try:
        cursor = connection.execute(
            'DELETE FROM tarefas WHERE id = ?',
            (id,)
        )

        connection.commit()

        if cursor.rowcount == 0:
            return jsonify({'Error':'Não foi possível detetar tarfea'})

        return jsonify({
            'menssage': 'Tarefa deletada com sucesso'
        })

    finally:
        connection.close()

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)