# 🔗 Encurtador de URL — TypeScript + Express

API Desenvolvida em NodeJS com TypeScript + Express.
Você insere a URL que deseja encurtar, e ela vai gerar uma nova URL com esse endpoint encurtado.
No momento, ela não grava em banco, apenas em memória de tempo de execução.

---

## 🚀 Tecnologias
- Node.js
- Express
- TypeScript
- Crypto (nativo do Node)
- CORS

---

## ⚙️ Como rodar o projeto

```bash
git clone https://github.com/victorgteixeira/Encurtador-de-URL---TypeScript.git

cd encurtador-url

npm install

npm run dev
```

---

## 🧩 Endpoints
- POST /encurtar

 - Cria um link encurtado.

 - Body (JSON):

```bash
{
  "url": "https://exemplo.com/minha-pagina"
}
```

- Retorno:
```bash
{
  "codigo": "a1B9xZ",
  "curta": "http://localhost:3000/a1B9xZ",
  "original": "https://exemplo.com/minha-pagina"
}
```

GET /:codigo

Redireciona o usuário para a URL original.

Exemplo:

- GET /a1B9xZ

 - ➡️ Redireciona para https://exemplo.com/minha-pagina

## 💾 Armazenamento

Atualmente, o projeto usa Map em memória (os links somem ao reiniciar o servidor).
Ideal para aprendizado, testes e pequenos projetos locais.