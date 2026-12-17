import { defineConfig } from "@playwright/test";
export default defineConfig({
  use: {
    channel: "chrome",
    baseURL: "http://127.0.0.1:4183",
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4183 --strictPort",
    url: "http://127.0.0.1:4183",
  },
});
