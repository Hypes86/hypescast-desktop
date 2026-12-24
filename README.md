# HypesCast Desktop

Aplicativo Windows do HypesCast. Abre https://hypescast.onrender.com
numa janela própria, com suporte a transmitir a tela com som.

## Gerar o instalador (.exe)

O build é feito no GitHub Actions (não precisa de PC Windows local):

1. Suba esta pasta para um repositório no GitHub.
2. Na aba **Actions**, rode o workflow **Build HypesCast Windows**
   (botão "Run workflow"), ou crie uma tag `v1.0.0`.
3. Quando terminar, baixe o artifact **HypesCast-Windows-Installer**.
   Dentro dele está o `HypesCast Setup 1.0.0.exe`.
4. Envie esse `.exe` para quem quiser instalar. O instalador cria
   atalho na área de trabalho e no menu Iniciar.

## Rodar local (desenvolvimento)

```bash
npm install
npm start
```

## Build local (só em Windows)

```bash
npm install
npm run dist
```

O instalador sai em `dist/`.
