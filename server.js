const express = require("express");
const cors = require("cors");
const fs = require("fs"); 

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

function lerViagens() {
    const data = fs.readFileSync("viagens.json", "utf8");
    return JSON.parse(data);
}

function salvarViagens(viagens) {
    fs.writeFileSync("viagens.json", JSON.stringify(viagens, null, 2))
}
//le as viagens
app.get("/api/viagens", (req, res) => {
    const viagens = lerViagens();
    res.json(viagens);
})

//rota get para buscar uma viagem específica pelo id
app.get("/api/viagens/:id", (req, res) => {
    //le todas as viagens do arquivo JSON
    const viagens = lerViagens();

    //procura a viagem com o id igual ao parametro da URL
    const viagem = viagens.find(u => u.id === parseInt(req.params.id));

    //se a viagem não for encontrada, retorna erro 404
    if (!viagem) {
        return res.status(404).json({ mensagem: "Viagem não encontrada" });
    }

    //se encontrada, envia a viagem como resposta JSON
    res.json(viagem);
});

app.post("/api/viagens", (req, res) => {

    //le as viagens salvas
    const data = fs.readFileSync("viagens.json");
    const viagens = JSON.parse(data);

    //cria uma nova viagem pegando os dados do body da requisição
    const novaViagem = {
        id: viagens.length > 0 ? viagens[viagens.length - 1].id + 1 : 1,
        usuarioId: req.body.usuarioId,
        origem: req.body.origem,
        destino: req.body.destino,
        horario: req.body.horario,
    };

    // pega todos os usuários
    const usuarios = lerUsuarios();

    //verifica se o usuario existe
    const usuario = usuarios.find(u => u.id === parseInt(req.body.usuarioId));
    if (!usuario) {
        return res.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    //adiciona no array
    viagens.push(novaViagem);

    //salva a viagem
    salvarViagens(viagens);

    //responde o cliente
    res.status(201).json(novaViagem);

})

//rota put para atualizar uma viagem pelo id
app.put("/api/viagens/:id", (req, res) => {
    //le todas as viagens do arquivo JSON
    const viagens = lerViagens();

    //procura a viagem pelo id da URL
    const viagem = viagens.find(v => v.id === parseInt(req.params.id));
    if (!viagem) {
        return res.status(404).json({ mensagem: "Viagem não encontrada" });
    }

    //atualiza os campos que vieram no body se existir
    viagem.origem = req.body.origem || viagem.origem;
    viagem.destino = req.body.destino || viagem.destino;
    viagem.horario = req.body.horario || viagem.horario;

    //salva todas as viagens de volta no JSON
    salvarViagens(viagens);

    //retorna a viagem atualizada
    res.json(viagem);
});

//rota delete para remover uma viagem pelo id
app.delete("/api/viagens/:id", (req, res) => {
    //le todas as viagens do arquivo JSON
    let viagens = lerViagens();

    //verifica se a viagem existe
    const viagem = viagens.find(v => v.id === parseInt(req.params.id));
    if (!viagem) {
        return res.status(404).json({ mensagem: "Viagem não encontrada" });
    }

    //filtra o array removendo a viagem com o id correspondente
    viagens = viagens.filter(v => v.id !== parseInt(req.params.id));

    //salva o array atualizado no JSON
    salvarViagens(viagens);

    //retorna mensagem de sucesso
    res.json({ mensagem: "Viagem removida com sucesso" });
});


//------------------------------------//
function lerUsuarios() {
    const data = fs.readFileSync("usuarios.json", "utf8");
    return JSON.parse(data);
}

function salvarUsuarios(usuarios) {
    fs.writeFileSync("usuarios.json", JSON.stringify(usuarios, null, 2));
  }

//le os usuarios
app.get("/api/usuarios", (req, res) => {
    const usuarios = lerUsuarios();
    res.json(usuarios);
});

//rota get para buscar um usuario específico pelo id
app.get("/api/usuarios/:id", (req, res) => {
    //le todas os usuarios do arquivo JSON
    const usuarios = lerUsuarios();

    //procura o usuario com o id igual ao parametro da URL
    const usuario = usuarios.find(u => u.id === parseInt(req.params.id));

    //se o usuario não for encontrado, retorna erro 404
    if (!usuario) {
        return res.status(404).json({ mensagem: "Usuario não encontrado" });
    }

    //se encontrado, envia o usuario como resposta JSON
    res.json(usuario);
});

//adiciona usuarios
app.post("/api/usuarios", (req, res) => {
    //le usuarios salvos
    const data = fs.readFileSync("usuarios.json");
    const usuarios = JSON.parse(data);
    //cria um novo usuario pegando os dados do body da requisição
    const novoUsuario = {
        id: usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1,
        nome: req.body.nome,
        email: req.body.email
    };

    //adiciona no array
    usuarios.push(novoUsuario);

    //salva o usuario
    salvarUsuarios(usuarios);

    //responde o cliente
    res.status(201).json(novoUsuario);

});

//rota put para atualizar um usuário pelo id
app.put("/api/usuarios/:id", (req, res) => {
    //le todos os usuários do arquivo JSON
    const usuarios = lerUsuarios();

    //procura o usuário pelo id da URL
    const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
    if (!usuario) {
        return res.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    //atualiza os campos que vieram no body se existir
    usuario.nome = req.body.nome || usuario.nome;
    usuario.email = req.body.email || usuario.email;

    //salva todos os usuários de volta no JSON
    salvarUsuarios(usuarios);

    //retorna o usuário atualizado
    res.json(usuario);
});


//deleta usuarios
app.delete("/api/usuarios", (req, res) => {
    //le usuarios salvos
    const data = fs.readFileSync("usuarios.json");
    const usuarios = JSON.parse(data);
    //verifica se usuario existe
    const usuario = usuarios.find(u => u.id === parseInt(req.params.id));
    if (!usuario) {
        return res.status(404).json({mensagem: "Usuário não encontrado"});
    }
    //filtra o usuario e remove do array
    usuarios = usuarios.filter(u => u.id !== parseInt(req.params.id));
    //salva o usuario
    salvarUsuarios(usuarios);
    //responde o cliente
    res.json({mensagem: "Usuário deletado com sucesso"});
})
//------------------------------------//

app.listen(5000, () => {
    console.log("Servidor rodando em http://localhost:5000");

});
