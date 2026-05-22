module.exports = {
  apps: [
    {
      name: "next-app",
      script: "node_modules/.bin/next",
      args: "start",
      cwd: "C:/opt/app",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
