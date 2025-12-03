# Gerador de QR Code e Senhas

Uma ferramenta CLI que permite gerar QR codes diretamente no terminal e criar senhas aleatórias com base em conjuntos de caracteres configuráveis. A interação ocorre por meio dos prompts definidos em [`src/prompts-schema/prompt-schema-main.js`](src/prompts-schema/prompt-schema-main.js), e as ações são orquestradas a partir de [`src/index.js`](src/index.js).

## Funcionalidades

- **Renderização de QR Code no terminal** por meio de [`createQRCode`](src/services/qr-code/create.js) ➜ [`handle`](src/services/qr-code/handle.js) usando [`prompt-schema-qrcode`](src/prompts-schema/prompt-schema-qrcode.js).
- **Geração de senha** baseada em conjuntos de caracteres configurados no ambiente, usando [`createPassword`](src/services/password/create.js), que depende de [`handle`](src/services/password/handle.js) e [`permittedCharacters`](src/services/password/utils/permittedCharacters.js).

## Começando

### Pré-requisitos

- Node.js 18+
- npm (instalado junto com o Node)

### Instalação

```sh
npm install
npm start
```

### Uso

```sh
npm install
npm start
```

### Arquitetura
![Arquitetura](docs/arquitetura.png)
