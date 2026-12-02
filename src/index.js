//npm init -y (crear proyecto )
//npm install expres cors dotnev 
//configuramos nuestro package.jason 
//type:commonsjs a module 
//creamos el comand dev para iniciar nuestro servidor 
//


import app from "./app.js";

const PUERTO = 3000;

//arrancar el servidor 
app.listen(PUERTO, () => {
    console.log(`El servidor esta corriendo en el puerto ${PUERTO}`);
});
