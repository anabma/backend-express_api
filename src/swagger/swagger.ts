import { getCoursesPath } from "../routes/course.routes";

export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'My API',
    version: '1.0.0',
    description: 'Modular Swagger Docs'
  },
  servers: [
    {
      url: 'http://localhost:3000'
    }
  ],
  paths: {
    ...getCoursesPath,
  },
  components: {
    schemas: {
      Course: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          name: { type: 'string' },
          description: { type: 'string' },
          learnifierId: { type: 'string' },
          format: {
            type: 'string',
            enum: ['3v3', '5v5', '7v7', '11v11'] // Adjust to match your Prisma Format enum
          }
        },
        required: ['id', 'name', 'description', 'learnifierId']
      }
    }
  }
};