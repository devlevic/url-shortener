# URL Shortener

Esta aplicação tem como objetivo encurtar URLs longas, gerando links curtos e fáceis de compartilhar.

## 🧱 Estrutura do Projeto

O projeto é desenvolvido em Node.js utilizando o NestJS, com foco em escalabilidade vertical. Sua estrutura modular permite a fácil separação de serviços em aplicações independentes no futuro.
Organização dos diretórios principais:

```
.docker/            # Arquivos de configuração do Docker
apps/
├─ accounts/        # Módulo de cadastro e autenticação de usuários
├─ key-generator/   # Geração de chaves únicas para URLs
├─ main/            # Ponto de entrada da aplicação NestJS
└─ shared/          # Componentes e utilitários compartilhados entre os módulos

```

## 🚀 Como executar o projeto

1. Duplique o arquivo .env.example para .env e preencha as variáveis de ambiente conforme necessário.
2. Suba a aplicação utilizando o comando: `docker compose up`
3. Após a inicialização, o servidor estará disponível em: <http://localhost:3000> (ou a porta definida no seu .env)

## 📚 Documentação da API

Acesse a documentação interativa via Swagger em: <http://localhost:3000/docs>
