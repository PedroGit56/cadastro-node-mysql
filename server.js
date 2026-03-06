const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const mysql = require('mysql2/promise');

const app = express();

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'cadastro_usuarios'
};

const pool = mysql.createPool(dbConfig);

app.use(cors());
app.use(express.json());

app.post('/cadastro', async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({ mensagem: "Email e senha são obrigatórios!" });
        }

        const [rows] = await pool.query(
            "SELECT * FROM usuarios WHERE email = ?",
            [email]
        );

        if (rows.length > 0) {
            return res.status(400).json({ mensagem: "Este e-mail já está cadastrado!" });
        }

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        await pool.query(
            "INSERT INTO usuarios (email, senha) VALUES (?, ?)",
            [email, senhaCriptografada]
        );

        res.status(201).json({ mensagem: "Usuário cadastrado com sucesso!" });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: "Erro interno do servidor" });
    }
});

app.listen(3000, () =>
    console.log("Servidor rodando! Acesse http://localhost:3000")
);
