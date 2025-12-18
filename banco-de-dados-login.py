import pyodbc
from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv

load_dotenv() 

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)


server = os.getenv("SERVER")
banco_dados = os.getenv("NOME_BANCO")

conn = pyodbc.connect(
    'Driver={ODBC Driver 17 for SQL Server};'
    f'Server={server};'
    f'Database={banco_dados};'
    'Trusted_Connection=yes;'
)


cursor = conn.cursor()
cursor.execute("SELECT DB_NAME() AS NomeBanco")
print("✅ Conectado ao banco:", cursor.fetchone()[0])



def criar_tabela():
    cursor.execute("""
    IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='users' AND xtype='U')
    CREATE TABLE users (
        id INT IDENTITY(1,1) PRIMARY KEY,
        nome NVARCHAR(30) NOT NULL,
        email NVARCHAR(100) UNIQUE NOT NULL,
        senha VARCHAR(100) NOT NULL,
        created_at DATETIME DEFAULT GETDATE()
    )
    """)
    conn.commit()
    print("✅ Tabela 'users' pronta.")

criar_tabela()

@app.route('/users',methods=['POST'])
def adicionarNome():
    try:
        data = request.get_json()
        nome = data['nome']
        email = data['email']
        senha = data['senha']
        cursor.execute("SELECT id FROM users WHERE email = ?", (email,))
        emailExistente = cursor.fetchone()
        if emailExistente:
            return jsonify({'error':'Email ja cadastrado'}),409
        cursor.execute(
        "INSERT INTO users (nome, email, senha) VALUES (?, ?, ?)",
        (nome, email, senha)
        )   
        cursor.commit()
        return jsonify({'message':'Conta criada com sucesso', 'error':''}),201
    except Exception as e:
        print(e)
        return jsonify({'error':'Erro  ao criar a conta'})
    
@app.route('/procurarUsuario',methods=['POST'])
def procurandoLogin():
    try:
        data=request.get_json()
        email = data['email']
        senha = data['senha']
        cursor.execute('SELECT nome,senha FROM users WHERE email =?',(email,))
        row = cursor.fetchone()
        if not row:
            return jsonify({'error':'Email ou senha incorretos'})
        senhaBanco = row[1]
        nome = row[0]
        if senhaBanco!=senha:
            return jsonify({'error':'Email ou senha incorretos'})
        else:
            return jsonify({'error':'', 'nome':f'{nome}'})
    except Exception as e:
        return jsonify({'error':'Erro na busca'})

if __name__== '__main__':
    criar_tabela()
    app.run(debug=True, port=5001)