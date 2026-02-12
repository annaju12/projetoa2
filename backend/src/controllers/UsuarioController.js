import fs from 'fs';
import Usuario from '../models/Usuario.js';

const caminhoArquivo = './src/data/usuarios.json';

export default class UsuarioController {

    static listar(req, res) {
        const dados = fs.readFileSync(caminhoArquivo);
        const usuarios = JSON.parse(dados);
        res.json(usuarios);
    }

    static criar(req, res) {
        const { nome, email } = req.body;

        if (!nome || !email) {
            return res.status(400).json({ mensagem: "Nome e email são obrigatórios" });
        }

        const novoUsuario = new Usuario(nome, email);

        const dados = fs.readFileSync(caminhoArquivo);
        const usuarios = JSON.parse(dados);

        usuarios.push(novoUsuario);

        fs.writeFileSync(caminhoArquivo, JSON.stringify(usuarios, null, 2));

        res.status(201).json(novoUsuario);
    }
}
