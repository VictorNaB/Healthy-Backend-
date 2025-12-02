module.exports = {
  apps: [
    {
      name: 'mi-aplicacion-backend', // Nombre de la aplicación
      script: 'dist/index.js',      // Ruta al archivo de entrada de tu aplicación
      instances: 2,                 // Número de instancias (ideal para modo clúster)
      exec_mode: 'cluster',         // Modo de ejecución (cluster o fork)
      autorestart: true,            // Reiniciar automáticamente si el proceso falla
      watch: false,                 // Habilitar la observación de cambios en archivos
      // env_production: {            // Variables de entorno para el entorno de producción
      //   NODE_ENV: 'production',
      //   PORT: 3000
      // }
    },
    {
      name: 'mi-aplicacion-frontend',
      script: 'npm',
      args: 'run start',
      cwd: './client', // Directorio de trabajo si la aplicación está en otro lugar
      instances: 1,
      autorestart: true,
      watch: false,
    }
  ],
};
