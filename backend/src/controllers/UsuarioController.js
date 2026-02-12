import fs from 'fs';
import Usuario from '../models/Usuario.js';

const caminhoArquivo = './src/data/usuarios.json';

export default class UsuarioController {

    static listar(req, res) {
        const dados = fs.readFileSync(caminhoArquivo);
        const usuarios = JSON.parse(dados);

        res.json({
            data: usuarios,
            count: usuarios.length
        });
    }

    static criar(req, res) {
        const { name, email, age } = req.body;

        if (!name || !email || !age) {
            return res.status(400).json({
                message: "Name, email e age são obrigatórios"
            });
        }

        const novoUsuario = new Usuario(name, email, age);

        const dados = fs.readFileSync(caminhoArquivo);
        const usuarios = JSON.parse(dados);

        usuarios.push(novoUsuario);

        fs.writeFileSync(caminhoArquivo, JSON.stringify(usuarios, null, 2));

        res.status(201).json({
            message: "Usuário cadastrado com sucesso!",
            data: novoUsuario
        });
    }
}
