module.exports = {
  apps: [
    {
      name: "next-app",
      script: ".next/standalone/server.js",
      cwd: "C:/opt/app",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
