# Kozzy Acesso - Projeto completo (Backend + Frontend)

## Estrutura
- backend/  -> API Node.js + Express + MongoDB (Mongoose)
- frontend/ -> Expo React Native (rode no web ou em dispositivo)

## Antes de rodar
1. Duplique `.env.example` para `.env` dentro da pasta `backend` e preencha `MONGO_URI` com a sua connection string do MongoDB Atlas.
   - Exemplo: `mongodb+srv://user:password@cluster0.../kozzydb?retryWrites=true&w=majority`
2. No Atlas, em Network Access, adicione seu IP ou permita 0.0.0.0/0 (temporariamente).

## Rodando backend
```bash
cd backend
npm install
npm run dev
```

## Rodando frontend (Expo)
```bash
cd frontend
npm install
npm run web   # ou `npm start` e escolha a opção web
```

## Observações
- API base está em `http://localhost:4000/api`. Se usar um dispositivo físico para testar o app, altere `services/api.js` para usar o IP da sua máquina.
- Não inclua sua senha em repositórios públicos. Mantenha `.env` privado.
