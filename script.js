
const API_URL = 'https://jsonplaceholder.typicode.com/posts';


const form = document.querySelector('form');
const inputTitle = document.querySelector('#post-titulo'); 
const inputConteudo = document.querySelector('#post-conteudo');
const container = document.querySelector('#container-de-posts');


form.addEventListener('submit', async function(event) {
    
    
    event.preventDefault();

    
    const novaPostagem = {
        title: inputTitle.value,
        body: inputConteudo.value,
        userId: 1
    };

    
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaPostagem)
    });

    
    const retornoAPI = await response.json();

    
    const postDiv = document.createElement('div');
    postDiv.innerHTML = `
        <h3>${retornoAPI.title}</h3>
        <p>${retornoAPI.body}</p>
        <hr>
    `;

    
    container.appendChild(postDiv);

    
    form.reset();
});