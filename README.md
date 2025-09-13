# Vollmed Cypress E2E

Este repositório contém os testes **end-to-end (E2E)** automatizados com **Cypress** para o projeto [Vollmed](https://github.com/alura-cursos/vollmedclient) (Front-end) e [Vollmed Server](https://github.com/alura-cursos/3745-cypress-volserver) (Back-end). Projeto de teste para aula da faculdade do curso de ADS Uninassau

Os testes cobrem os principais fluxos da aplicação:

* Login 
* Cadastro

---

## 📂 Estrutura do projeto

```
cypress/
  └─ e2e/
      ├─ login.cy.js
      └─ cadastro.cy.js
```

---

## 🚀 Pré-requisitos

* Node.js >= 18
* npm >= 10
* Back-end Vollmed Server rodando ([3745-cypress-volserver](https://github.com/alura-cursos/3745-cypress-volserver))
* Front-end Vollmed Client rodando ([vollmedclient](https://github.com/alura-cursos/vollmedclient))

---

## 🔹 Configuração

1. Clone este repositório:

```bash
git clone <seu-repositorio>
cd <seu-repositorio>
```

2. Instale as dependências:

```bash
npm install
```

3. Garanta que o **back-end** esteja rodando:

```bash
cd ../3745-cypress-volserver
npm install
npm start
```

4. Inicie o **front-end**:

```bash
cd ../vollmedclient
npm install
npm start
```

---

## 🧪 Rodando os testes Cypress

### 1. Interface gráfica do Cypress:

```bash
npx cypress open
```

* Escolha um navegador
* Clique no arquivo de teste que deseja rodar (`login.cy.js`, `cadastro.cy.js`, etc.)

### 2. Modo headless (linha de comando):

```bash
npx cypress run
```

---

## 🔹 Exemplos de testes incluídos

### Login

* Testa pagina de login
* Testa login com credenciais válidas

### Cadastro

* Acessa a tela de cadastro
* Preenche o formulário com dados válidos
* Valida a mensagem de sucesso

---

## ⚡ Observações

* Os seletores de teste usam `data-test` para maior confiabilidade.
* Emails de cadastro são gerados dinamicamente para evitar conflitos.
* Se necessário, ajuste as URLs (`localhost:3000` ou `5173`) conforme seu ambiente.

---

## 📌 Referências

* [Cypress Documentation](https://docs.cypress.io/)
* [Vollmed Client](https://github.com/alura-cursos/vollmedclient)
* [Vollmed Server](https://github.com/alura-cursos/3745-cypress-volserver)
