const http = require('http'); // importamos el módulo http para crear un servidor
const querystring = require('querystring'); // importamos el módulo querystring para parsear los datos al formulario

const server = http.createServer((req, res) => { // creamos el servidor y le pasamos una función callback que recibe la solicitud (req) y la respuesta es res
    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    // ruta de /login
    if (req.url === '/login') {
        res.end('<h1>¡Te has logeado correctamente!</h1>'); // mensaje de te has logeado correctamente
        return;
    }

    // ruta de /registrar
    if (req.url === '/registrar') { //usamos el método res.end() para enviar la respuesta al cliente
        // en este caso un formulario de registro de usuario y el boton de enviar formulario
        res.end(`
            <h1>Registrar usuario</h1> 
            <form action="/registrar-usuario" method="POST">
                <input type="text" name="nombre" required /> //campo de texto para el nombre del usuario
                <button type="submit">Registrar</button> //botón de enviar formulario y mandaar los datos al servidor
                // y de alli se muestra en la consola del servidor el nombre que pusimos
            </form>
        `);
        return;
    }

    // ruta de /registrar-usuario  el (POST)
    if (req.url === '/registrar-usuario' && req.method === 'POST') { // se verifica que la ruta sea /registrar-usuario y que el método sea POST
        let body = ''; // variable para almacenar los datos del formulario
        req.on('data', chunk => body += chunk); // se escucha el evento 'data' para recibir los datos del formulario
        req.on('end', () => {
            const { nombre } = querystring.parse(body); // se parsea el body para obtener el nombre del usuario
            console.log('Usuario recibido:', nombre); // se muestra en la consola del servidor el nombre que se puso
            res.end(`<h1>Registrado: ${nombre}</h1>`); // se envía la respuesta al cliente con el nombre del usuario registrado
        }); 
        return;
    }

    res.statusCode = 404;
    res.end('<h1>404 - No encontrado</h1>'); // si la ruta no es ninguna de las anteriores, se envía un mensaje de error 404
});

server.listen(3000, () => {
    console.log('Servidor en http://localhost:3000'); // se indica que el servidor está escuchando en el puerto 3000 
    //practicamente se accede a la ruta de /registrar y se puede registrar un usuario y se muestra en la consola del servidor el nombre que pusimos 
    //lo que mencione hace rato en el codigo de arriba
});


//http://localhost:3000/registrar para registro 
// http://localhost:3000/login para el login 