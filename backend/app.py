from flask import Flask, request, jsonify
from flask_cors import CORS
from database import get_connection, init_db

app = Flask(__name__)
CORS(app, resources={
    r'/api/*': {'origens':'http://localhost:5173'}
    })

@app.route('/api')
def teste():
    return '<h1>Teste</h1>'

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)