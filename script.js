const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=5';

async function fetchAndDisplayData() {
    const container = document.getElementById('api-data-container');
    container.innerHTML = '<p>Obteniendo datos de la API...</p>';

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Error en la solicitud: ${response.statusText}`);
        }

        const data = await response.json();

        if (data.length === 0) {
            container.innerHTML = '<p>No se encontraron datos en la API.</p>';
            return;
        }

        container.innerHTML = '';

        data.forEach((post, index) => {
            const postId = post.id;
            const postTitle = post.title;
            const postBody = post.body;

            const itemDiv = document.createElement('div');
            itemDiv.classList.add('item');

            if (index === 0) {
                itemDiv.classList.add('item--highlight');
            }

            itemDiv.innerHTML = `
                <h3 class="item__title">ID ${postId}: ${postTitle}</h3>
                <p class="item__body">${postBody}</p>
            `;

            container.appendChild(itemDiv);
        });

    } catch (error) {
        console.error('Hubo un error al consumir la API:', error);
        container.innerHTML = `<p style="color: red;">Error al cargar los datos: ${error.message}</p>`;
    }
}

fetchAndDisplayData();