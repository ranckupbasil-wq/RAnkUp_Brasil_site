# RankUP Brasil - Otimização Google Meu Negócio

Este é o código fonte da Landing Page da RankUP Brasil, desenvolvida com React, TypeScript, Vite e Tailwind CSS.

## 🚀 Como rodar o projeto

Se você baixou este projeto via arquivo ZIP, siga os passos abaixo para colocá-lo para funcionar no seu computador.

### Pré-requisitos
*   [Node.js](https://nodejs.org/) instalado (versão 18 ou superior).

### Passo a Passo

1.  **Instalar dependências**
    Abra o terminal na pasta do projeto e execute:
    ```bash
    npm install
    ```

2.  **Rodar servidor de desenvolvimento**
    Para ver o site funcionando localmente:
    ```bash
    npm run dev
    ```
    O terminal mostrará um link (geralmente `http://localhost:5173`). Clique nele para abrir.

3.  **Gerar versão de produção**
    Para gerar os arquivos finais otimizados para colocar na internet (Vercel, Netlify, etc):
    ```bash
    npm run build
    ```
    Os arquivos serão gerados na pasta `dist`.

## 🛠️ Tecnologias Utilizadas

*   **React 18**
*   **TypeScript**
*   **Vite** (Build tool ultra-rápida)
*   **Tailwind CSS** (Estilização)
*   **Framer Motion** (Animações)
*   **Lucide React** (Ícones)

## 📦 Estrutura de Pastas

*   `/src` (ou raiz): Código fonte da aplicação
*   `/components`: Componentes reutilizáveis (Navbar, Hero, Features, etc)
*   `index.html`: Arquivo de entrada
*   `vite.config.ts`: Configuração do bundler
