## 🐾 Projeto: PokeQuest — Desafio React Avançado

Um SPA em React + TypeScript que lista pokémons usando a PokeAPI, com página de detalhes, tema clássico/dark e filtro por tipo.
Explore, filtre e visualize informações como nome, imagem e ID de cada pokémon.
---

## Tecnologias
- ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=fff)  
- ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=fff)  
- ![styled-components](https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styled-components&logoColor=fff)  
- ![React Router](https://img.shields.io/badge/React%20Router-CA4245?style=for-the-badge&logo=react-router&logoColor=fff)  
- ![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=fff)  
- ![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=fff)
- ![React Testing Library](https://img.shields.io/badge/Testing%20Library-FF6347?style=for-the-badge&logoColor=fff)  
- ![PokeAPI](https://img.shields.io/badge/PokeAPI-FF0000?style=for-the-badge&logoColor=fff)

---
## 🚀 Demonstração

## 🖥️ Tela inicial
![Tela Inicial](./src/assets/design/Macbook-Pro-16-1797x1117.png)
## 🔎 Detalhes do pokémon
![🔎 Detalhes do pokémon](./src/assets/design/Macbook-Pro-16-details-1797x1117.png)
## 🎨 Tema Dark/Light
![🎨 Tema Dark/Light](./src/assets/design/Macbook-Pro-16-Dark-1797x1117.png)
## 📱 Responsive
![📱 Responsive](./src/assets/design/iPhone-14-390x1023.png)
--
## 📂 Estrutura do Projeto
```bash
📁 POKEQUEST
 ┣ 📂 src
 ┃ ┣ 📂 components       # Componentes reutilizáveis
 ┃ ┣ 📂 hooks            # Custom hooks
 ┃ ┣ 📂 pages            # Páginas do app
 ┃ ┣ 📂 services         # Consumo da PokeAPI
 ┃ ┣ 📂 contexts         # Context API (tema)
 ┃ ┗ 📂 styles           # styled-components globais e temas
 ┣ 📜 index.html          # Estrutura HTML
 ┗ 📜 README.md           # Documentação
 ```
 ---
## Como rodar
1. Clone este repositório:
   ```bash
   git clone https://github.com/Guilherme-Henry-Dev/my-pokedex.git
   ```
2. `npm install`
3. `npm run dev` (ou `npm start` se usar outro script)
4. Abra `http://localhost:5173`

## Scripts
- `npm run dev` — iniciar em dev
- `npm run build` — build
- `npm run preview` — preview
- `npm test` — rodar testes
---

## Decisões técnicas (resumo)
- Separação serviços/hooks/components para clean code.
- Fetch inicial com `pokemon?limit=10&offset=X` e depois fetch paralelo dos detalhes para exibir imagem nome e id.
- Theme toggler em Context API com persistência local.
- Styled-components para controlar visual clássico/pixelizado.
---
## 📌 Funcionalidades

 - [x] Listagem de pokémons via PokeAPI

 - [x] Página de detalhe de cada pokémon

 - [x]  Tema clássico e dark/light mode

 - [x]  Estrutura limpa com componentes, hooks e serviços separados

 - [x]  Testes com Jest, React Testing Library e MSW


---
## 🛣️ Próximos Passos (Roadmap)

🔹 Filtro com tipos de Pokémons

🔹 Gráficos com estatísticas dos pokémons

🔹 Melhorias de UI/UX com animações

---
## 📝 Licença

Este projeto está sob a licença MIT.

Sinta-se livre para usar e modificar ✨

---
## 🙋‍♂️ Autor

- 👨‍💻 Desenvolvido com dedicação por Guilherme Henry

- 📍 Belo Horizonte

- 📧 guilherme.henrydesigner@gmail.com