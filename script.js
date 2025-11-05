// Función para retrasar carga del script
setTimeout(() => {
  // Defino variables
  const nombre = prompt('Ingresa tu nombre: ');
  const apellido = prompt('Ingresa Tu Apellido: ');
  const edad = Number(prompt('Ingresa tu Edad: '));

  // Variable que guarda mensaje generado
  let mensaje;

  // Genero mensaje de acuerdo a la edad ingresada
  if(edad <18){
    mensaje='No tienes permitida la entrada!';
  } else if (edad===18){
    mensaje='Puedes Ingresar solo por 2 Horas!';
  }else{
    mensaje='Puedes Ingresar Tranquilamente!';
  }

  // Impresión de resultados
  alert(`${nombre} ${apellido} \npor tener ${edad} años,\n${mensaje}`);

  
}, 500);


