import express from "express";
import cors from "cors";
import crypto from "crypto";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const urls = new Map<string, string>();
const CHARSET = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function gerarCodigo(tamanho = 6) {

    let codigo = "";

    for (let i = 0; i < tamanho; i++) {

        const idx = crypto.randomInt(0, CHARSET.length);

        codigo += CHARSET[idx];

    }

    return codigo;

}

function validarUrl(raw: string) {

    const temProtocolo = /^https?:\/\//i.test(raw);

    try {

        const url = new URL(temProtocolo ? raw : `http://${raw}`);
        return url.toString();

    } catch {

        return null;

    }
}

app.post("/encurtar", (req, res) => {

    const { url } = req.body;
    if (!url) {

        console.warn("Requisição sem campo URL");

        return res.status(400).send("Campo 'url' é obrigatório");

    }

    const urlValida = validarUrl(url);
    if (!urlValida) {

        console.warn("URL inválida");

        return res.status(400).send("URL inválida");
    }


    let codigo = gerarCodigo();
    while (urls.has(codigo)) codigo = gerarCodigo();

    urls.set(codigo, urlValida);

    const base = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`;

    return res.json({

        codigo,
        curta: `${base}/${codigo}`,
        original: urlValida,

    });
});


app.get("/:codigo", (req, res) => {
    const destino = urls.get(req.params.codigo);
    if (!destino) return res.status(404).send("Link não encontrado");
    res.redirect(destino);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
