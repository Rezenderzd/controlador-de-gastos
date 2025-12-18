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


cursor.execute("IF OBJECT_ID('dbo.itens', 'U') IS NOT NULL DROP TABLE dbo.itens;")

def criar_tabela():
    cursor.execute("""
    IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='itens' AND xtype='U')
    CREATE TABLE itens (
        id INT IDENTITY(1,1) PRIMARY KEY,
        email NVARCHAR(30) NOT NULL,
        item NVARCHAR(100) NOT NULL,
        valor DECIMAL(10,2) NOT NULL
        CONSTRAINT UQ_itens_email_item UNIQUE (email, item)
    )
    """)
    conn.commit()
    print("✅ Tabela 'itens' pronta.")


@app.route('/itens', methods = ['POST'])
def adicionarItem():
    try:
        data = request.get_json()
        item = data['itemGasto']
        email = data['emailDoUsuario']
        valor = data['valorGastoItem']
        cursor.execute(
        "INSERT INTO itens (email, item, valor) VALUES (?, ?, ?)",
        (email, item, valor)
        ) 
        conn.commit()
        return jsonify({'message':'Item adicionado com sucesso', 'error':''}),201
    except Exception as e:
        print(e)
        if '2627' in str(e) or 'UNIQUE' in str(e):
            return jsonify({'error': 'Você já adicionou esse item'}), 409
        return jsonify({'error':'Erro  ao adicionar item'})

@app.route('/buscandoItem', methods=['POST'])
def buscandoItens():
    try:
        data = request.get_json()
        email = data['emailDoUsuario']
        cursor.execute("SELECT item, valor FROM itens WHERE email = ?", (email,))
        linhaItens = cursor.fetchall()
        nomeItem = [linha[0] for linha in linhaItens]
        valorItem = [linha[1] for linha in linhaItens]
        return jsonify({'nomes': nomeItem, 'valor': valorItem})
    except Exception as e:
        print(f"Erro: {e}")
        return jsonify({'error':'Erro ao pegar os itens no banco de dados'})
    
    
@app.route('/excluir', methods=['POST'])
def excluir_itens():
    try:
        data = request.get_json()
        email = data.get('emailDoUsuario')
        item = data.get('item')
        cursor.execute('DELETE FROM itens WHERE email=? AND item=?',(email,item))
        conn.commit()
        cursor.execute('SELECT item, valor FROM itens WHERE email=?',(email,))
        linhaItens = cursor.fetchall()
        nomeItem = [linha[0] for linha in linhaItens]
        valorItem = [linha[1] for linha in linhaItens]
        return jsonify({'message':'Item excluido com sucesso!', 'error': '', 'nomes': nomeItem, 'valor': valorItem})
    except Exception as e:
        print(f'Erro: {e}')
        return jsonify({'message':'', 'error': 'Erro ao excluir item'})

def criar_tabela_salario():
    cursor.execute("""
    IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='tabela_salario' AND xtype='U')
    CREATE TABLE tabela_salario (
        id INT IDENTITY(1,1) PRIMARY KEY,
        email NVARCHAR(30) NOT NULL,
        salario DECIMAL(15,2) NOT NULL
    )
    """)
    conn.commit()
    print("✅ Tabela 'tabela_salario' pronta.")

@app.route("/editandoSalario", methods = ['POST'])
def editar_salario():
    data = request.get_json()
    email = data.get('emailDoUsuario')
    salario = data.get('salarioTotal')
    cursor.execute("SELECT salario from tabela_salario WHERE email = ?",(email,))
    row = cursor.fetchone()
    if row:
        cursor.execute("UPDATE tabela_salario SET salario=? WHERE email=?",(salario,email))
        conn.commit() 
    else:
        cursor.execute(
        "INSERT INTO tabela_salario (email, salario) VALUES (?, ?)",
        (email, salario)
        )
        conn.commit()
    return jsonify({'status': 'sucesso', 'mensagem': 'Salário atualizado'})

@app.route("/buscandoSalario",  methods = ["POST"])
def buscando_salario():
    data = request.get_json()
    email = data.get('emailDoUsuario')
    cursor.execute("SELECT salario from tabela_salario WHERE email = ?",(email,))
    row = cursor.fetchone()
    if row:
        salario = row[0]
        return jsonify({'salario': salario})
    else:
        return jsonify({'salario': 0})


if __name__== '__main__':
    criar_tabela()
    criar_tabela_salario()
    app.run(debug=True, port=5002)