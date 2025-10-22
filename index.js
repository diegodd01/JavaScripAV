
let tableContent = '';
let totalProducts = [];
const productsTableElem= document.querySelector('#productsTable');

const goToProductDetails = (productID) => {
    const selectProduct = totalProducts.find(product => product.id === productID);
    localStorage.setItem('selectedProduct', JSON.stringify(selectProduct));
    window.location.href = `product-details.html?id=${productID}`;

};

fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(products => {
    totalProducts = products;
    products.forEach(product => {
      tableContent += 
      `<tr>
        <td <a href= "#" onclick="goToProductDetails(${product.id})">${product.title}</a></td>
      
        <td>${product.price}</td>
        <td>
            <img   
            src="${product.image}" 
            alt="${product.title}" 
            width="100"
            height="150">
        </td>
       
      </tr>`;
    });
    productsTableElem.innerHTML = tableContent;

  }  );
