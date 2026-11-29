# Corpo Culto Suplementos — Site

Site estático da loja Corpo Culto Suplementos (Toledo - PR).

## Estrutura

```
index.html        → Início (abertura + vitrine em carrossel + localização)
planos.html       → Planos ELITE (Elite / Elite Pro / Elite Black)
campanhas.html    → Campanha Respire Fundo
comunidade.html   → Grupos VIP (links de convite do WhatsApp)
privacidade.html  → Política de Privacidade (LGPD)
css/style.css     → Estilo global (fundo padronizado, carrossel, cores dos planos)
js/dados.js       → Dados centralizados (edite aqui: produtos, preços, links, horários)
js/script.js      → Comportamento (menu, carrossel, filtros, dots, links WhatsApp/Instagram)
```

## Como atualizar

- **Produtos/preços/imagens:** edite `js/dados.js` (array `produtos`).
- **Links dos grupos VIP:** edite `js/dados.js` (array `grupos`).
- **WhatsApp/Instagram/horários:** edite `js/dados.js` (objeto `loja`).
- Todas as páginas usam os mesmos caminhos relativos: `css/style.css` e `js/*.js`.

## Branch de template

A branch `template-base` guarda uma cópia limpa do projeto antes das
personalizações — use-a como ponto de partida para adaptar o site a outras lojas:

```bash
git clone -b template-base <url-do-repo> nova-loja
```
