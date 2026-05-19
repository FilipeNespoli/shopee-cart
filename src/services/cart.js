//quais ações meu carrinho pode fazer?
//casos de uso

// ✅ adicionar item no carrinho
async function addItem(userCart, item) {
  userCart.push(item); //"empurra" o item para dentro do array(carrinho)
}

//calcular o total
async function calculateTotal(userCart) {
  console.log("\nShopee Cart Total IS!");

  const result = userCart.reduce((total, item) => total + item.subtotal(), 0); //faz um loop no array(carrinho)
  console.log(`🛒 Total: ${result}`);
}

//deletar item do carrinho
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);

  if (index !== -1) {
    userCart.splice(index, 1); //deleta um item do array(carrinho)
  }
}

//remover item - diminui 1 item
async function removeItem(userCart, item) {

    const indexFound = userCart.findIndex((p) => p.name === item.name)

    if(indexFound == -1){
        console.log("item não encontrado");
        return;
    }

    if(userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    }

    if(userCart[indexFound].quantity == 1){
        userCart.splice(indexFound, 1);
    }

    // trasnforma o indice visual do usuario, para o indice do backend
    /*const deleteIndex = index - 1;

    if(index >= 0 && index < userCart.length){
        userCart.splice(deleteIndex, 1)
    }*/
}

async function displayCart(userCart) {
  console.log("\nShopee cart list:");
  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity} | Subtotal $ ${item.subtotal()}`,
    );
  });
}

export { addItem, calculateTotal, deleteItem, removeItem, displayCart };
