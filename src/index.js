//npm init -y (crear proyecto)
//npm install express cors
//configuramos nuestro package.json
//type: commonjs a module
//creamos el comando dev para iniciar nuestro servidor

import app from "./app.js";

const PUERTO = 3000;

//arrancar el servidor
app.listen(PUERTO, () => {
    console.log(`El servidor esta corriendo en el puerto ${PUERTO}`);
});
