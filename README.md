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

## 🛠️ Pontos de Melhoria e Considerações Técnicas

### Escalabilidade Horizontal

Embora a aplicação esteja pronta para escalar verticalmente, ela também pode ser separada em múltiplos serviços com suas próprias bases de dados, permitindo escalabilidade horizontal. Nesse cenário, alguns desafios técnicos podem surgir:

#### 1. Esgotamento de Chaves

Atualmente, as chaves são geradas aleatoriamente com 6 caracteres em base62, resultando em 62^6 combinações (~56 bilhões). Esse número é alto o suficiente para suportar grandes volumes de uso por anos. Ainda assim, é possível adicionar um tempo de expiração para os links, permitindo o reaproveitamento de códigos antigos.

#### 2. Colisão de Chaves

Apesar da baixa probabilidade, colisões podem ocorrer, especialmente com múltiplas instâncias gerando códigos simultaneamente. Hoje, há verificação e regeneração em caso de duplicidade, mas esse controle se torna mais complexo com múltiplas bases.
Solução sugerida: pré-gerar chaves únicas e armazená-las em um serviço de leitura rápida.

#### 3. Acoplamento entre Serviços

O módulo de encurtamento de URLs depende do ID do usuário autenticado. Há duas formas de integrar isso em uma arquitetura distribuída:

- Comunicação direta entre serviços via HTTP
  ou
- Uso de mensageria assíncrona (ex: RabbitMQ, Kafka)

Apesar da possibilidade de inconsistência eventual, o impacto seria mínimo, já que operações sensíveis como edição e exclusão dependem disso, mas a criação e o redirecionamento das URLs não seriam afetados.
