const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'My Swagger',
    description: 'Setup Swagger Project'
  },
  host: 'localhost:3000',
  tags: [
    {
      name: 'Admin',
      description: 'Admin operations'
    },
  ],
  securityDefinitions: {
    bearerAuth: {
      type: 'apiKey',
      name: 'Authorization',
      in: 'header'
    }
  }
};

const outputFile = './src/swagger-output.json';
const routes = ['./src/routes/userRoutes.ts'];

/* NOTE: If you are using the express Router, you must pass in the 'routes' only the 
root file where the route starts, such as index.js, app.js, routes.js, etc ... */

swaggerAutogen(outputFile, routes, doc);