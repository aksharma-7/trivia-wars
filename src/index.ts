import App from "./app";

const app = new App({
    port: 5000,
    middlewares: [],
    controllers: [],
});

app.listen();
