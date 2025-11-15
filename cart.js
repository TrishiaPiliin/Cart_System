const main = document.querySelector('main');
// console.log(main)

const section = main.firstElementChild;
// console.log(section);

const h2 = section.firstElementChild;
// console.log(h2);

const article = h2.nextElementSibling;
console.log(article);

const productArray = Array.from(article.children);

productArray.forEach((p) =>{
    const button = p.lastElementChild;
    console.log(button);  
    
    const cart = document.createElement('h3'); 
h5.innerText = p.firstElementChild.firstElementChild
                .nextElementSibling.firstElementChild
                .nextElementSibling.firstElementChild
                .nextElementSibling.firstElementChild
                .firstElementChild.innerText;

cart.appendChild(p)

})

