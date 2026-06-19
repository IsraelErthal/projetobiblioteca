# Sistema de Reservas Biblioteca SESI/SENAI

Sistema full-stack para reserva de salas e computadores em instituicao educacional.

## Pre-requisitos

- Java 17
- Maven ou Maven Wrapper
- Node 18+
- MySQL 8+

## Backend

```bash
cd biblioteca/biblioteca
./mvnw spring-boot:run
```

Swagger UI: http://localhost:8080/swagger-ui/index.html

Credenciais admin padrao:

- E-mail: `admin@biblioteca.com`
- Senha: `Admin@2025`

## Frontend

```bash
cd bibliotecaFront/bibliotecafront
npm install
npm run dev
```

O Vite abre em http://localhost:3007.

## Variaveis de ambiente

Backend:

- `DB_URL`: URL JDBC do MySQL. Padrao `jdbc:mysql://localhost:3307/biblioteca?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=America/Sao_Paulo`
- `DB_USERNAME`: usuario do banco. Padrao `root`
- `DB_PASSWORD`: senha do banco. Padrao `root`
- `JWT_SECRET`: segredo HMAC do JWT. Padrao de desenvolvimento em `application.properties`
- `JWT_EXPIRATION`: expiracao do JWT em ms. Padrao `86400000`
- `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`: configuracao SMTP opcional

Frontend:

- `VITE_API_URL`: URL base da API. Padrao `http://localhost:8080`

## Observacoes

As migracoes Flyway ficam em `biblioteca/biblioteca/src/main/resources/db/migration`.
As respostas da API seguem o envelope `{ success, data, message }`, e erros retornam `{ success, error, details }`.
