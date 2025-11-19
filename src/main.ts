import { createApp } from "vue";
import { Quasar } from "quasar";
import { createPinia } from "pinia";
import "@quasar/extras/material-icons/material-icons.css";
import "quasar/src/css/index.sass";
import "./style.css";
import App from "./App.vue";

const app = createApp(App);

app.use(createPinia());
app.use(Quasar, {
  plugins: {}, // import Quasar plugins and add here
});

app.mount("#app");
