# Lamborghini Garage

Aplicativo React Native para exibir uma garagem de carros Lamborghini, permitindo visualizar detalhes, imagens e preços dos modelos.

## Funcionalidades

- Listagem de carros Lamborghini com detalhes (nome, ano, preço)
- Visualização de imagem do carro
- Navegação entre diferentes modelos
- Botão de compra (Buy This)
- Interface estilizada e responsiva

## Estrutura do Projeto

```
lamborghini-garage/
├── assets/                # Imagens e ícones
├── src/
│   ├── apis/              # Funções para requisições à API
│   ├── components/        # Componentes reutilizáveis (CardView, BuyButton, Divider)
│   ├── constants/         # Constantes globais (URLs)
│   └── screens/           # Telas principais (GarageScreen)
├── App.tsx                # Ponto de entrada do app
├── package.json           # Dependências e scripts
├── tsconfig.json          # Configuração TypeScript
└── ...
```

## Como rodar o projeto

1. Instale as dependências:
   ```sh
   npm install
   ```

2. Inicie o projeto:
   ```sh
   npm start
   ```
   Ou use:
   ```sh
   npm run android
   # ou
   npm run ios
   # ou
   npm run web
   ```

3. O app será aberto no Expo Go ou no emulador.

## Tecnologias utilizadas

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Axios](https://axios-http.com/)

## Estrutura dos Componentes

- **CardView**: Exibe informações do carro, imagem, preço e botões de navegação.
- **BuyButton**: Botão estilizado para simular compra.
- **Divider**: Linha divisória visual.
- **GarageScreen**: Tela principal com o CardView centralizado.

## API de Dados

Os dados dos carros são obtidos da [Fake Data API Lamborghini](https://digitalinnovationone.github.io/fake-data-api-lamborghini/api/lamborghini.json).

---