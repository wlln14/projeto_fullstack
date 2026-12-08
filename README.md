# Sistema de Cadastro de Alunos — Full Stack

Aplicação web acadêmica para gerenciamento de alunos, desenvolvida com frontend em React e backend em Java com Spring Boot. A aplicação utiliza uma API REST para comunicação entre as camadas e MySQL para persistência dos dados.

## Tecnologias

### Backend
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Lombok
- MySQL Driver

### Frontend
- React
- Material UI (MUI)

### Banco de dados
- MySQL

## Arquitetura e funcionamento

O frontend React apresenta a interface de interação e consome os endpoints disponibilizados pelo backend Spring Boot. O backend concentra as regras da aplicação e utiliza Spring Data JPA para realizar operações de persistência no MySQL.

## Como executar

### Backend
1. Configure a conexão com o MySQL no arquivo `application.properties`, informando URL, usuário e senha do banco.
2. Abra o projeto backend em uma IDE compatível com Maven/Spring Boot.
3. Execute a aplicação Spring Boot.

### Frontend
1. Acesse a pasta do frontend.
2. Instale as dependências com `npm install`.
3. Inicie o ambiente de desenvolvimento com `npm start` ou `npm run dev`, conforme os scripts definidos no `package.json`.

## Objetivo

Projeto desenvolvido para praticar integração entre frontend e backend, construção de API REST, operações de cadastro e persistência de dados.

## Autor

Willian Gama Barbosa — [GitHub](https://github.com/wlln14)
