# 🛒 Shopee Cart (Simulação de Carrinho de Compras)

## 📌 Descrição

Este projeto é uma simulação simples de um carrinho de compras, desenvolvido em **Node.js usando ES Modules**. Ele permite adicionar itens, remover, deletar e calcular o total do carrinho.

Nada de banco, nada de API, só lógica pura — do jeito que deveria começar.

---

## 🚀 Funcionalidades

* Adicionar item ao carrinho
* Remover item (decrementa quantidade ou remove)
* Deletar item completamente
* Listar itens do carrinho
* Calcular valor total

---

## 🧠 Estrutura do Projeto

```
/cart-shopee
│   package.json
│   readme.md
│   
└───src
    │   index.js
    │   
    └───services
            cart.js
            item.js
```

---

## 📦 Como funciona

### `item.js`

Responsável por criar um item do carrinho.

Cada item possui:

* `name`
* `price`
* `quantity`
* `subtotal()` → calcula automaticamente o valor total do item

---

### `cart.js`

Contém as regras de negócio do carrinho:

* `addItem` → adiciona item ao carrinho
* `deleteItem` → remove item pelo nome
* `removeItem` → diminui quantidade ou remove item
* `displayCart` → exibe os itens
* `calculateTotal` → soma o valor total

---

### `index.js`

Arquivo principal que simula o uso do carrinho:

* Cria itens
* Adiciona ao carrinho
* Remove itens
* Exibe carrinho
* Calcula total

---

## ▶️ Como executar

### Pré-requisitos

* Node.js (versão moderna com suporte a ES Modules)

### Rodar o projeto

```bash
node src\index.js
```

---

## 📋 Exemplo de saída

```
========================================
Welcome to the your Shopee Cart!
========================================
Shopee Cart List:
1. Hot Wheels Lamborghini - R$39.99 | 2x | Subtotal R$79.98
========================================
Shopee Cart Total is:
🛒 Total: R$79.98
========================================
```

---


