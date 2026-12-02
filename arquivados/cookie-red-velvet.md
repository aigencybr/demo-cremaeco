# Cookie Red Velvet (removido do cardápio em 02/12/2026)

Para recolocar: cole o item abaixo em `data/menu.json` e em `NEW_COOKIES`
(`components/sections/CookiesCrema.tsx`), e volte a grade para 3 colunas
(`sm:grid-cols-3`, sem `max-w-2xl mx-auto`). A foto `public/cookie-red-velvet.jpg` continua na pasta.

Versão completa de antes da remoção: tag git `antes-remove-red-velvet` (commit 72cd1be).

## data/menu.json
```json
  {
    "id": "cookie-red-velvet",
    "name": "Cookie Red Velvet",
    "description": "Cookie de massa aveludada de cacau, macio por dentro, com gotas de chocolate branco derretendo em cada mordida",
    "price": 17.90,
    "category": "doce",
    "image_url": "/cookie-red-velvet.jpg",
    "highlight": true,
    "position": 45
  },
```

## components/sections/CookiesCrema.tsx
```ts
  {
    id: 'cookie-red-velvet',
    name: 'Cookie Red Velvet',
    description: 'Cookie de massa aveludada de cacau, macio por dentro, com gotas de chocolate branco derretendo em cada mordida',
    price: 17.90,
    category: 'doce',
    image_url: '/cookie-red-velvet.jpg',
    highlight: true,
    position: 81,
  },
```
(entra entre o Tradicional e o Chocotella)
