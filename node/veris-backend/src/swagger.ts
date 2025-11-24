import swaggerAutogen from 'swagger-autogen';

const swagger = swaggerAutogen();

const doc = {
  info: {
    title: 'Veris',
    description: 'Documentación de la API para prueba técnica Veris',
  },
  host: 'localhost:3000',
  schemes: ['http'],
};

const outputFile = './src/swagger_output.json'; 
const endpointsFiles = ['./src/routes/veris.ts'];


// swaggerAutogen()(outputFile, endpointsFiles, doc);

swagger(outputFile, endpointsFiles, doc).then(async () => {
  console.log("Swagger generado. Inicializando servidor...");
  await import('./index');
});
