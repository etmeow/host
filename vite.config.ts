import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";
import { dependencies } from "./package.json";

export default defineConfig({
    plugins: [
        react(),
        federation({
            name: "host",
            remotes: {
                board: {
                    type: "module",
                    name: "board",
                    entry: "http://localhost:5001/dist/remoteEntry.js",
                },
            },
            shared: {
                react: {
                    requiredVersion: dependencies["react"],
                    singleton: true,
                },
                "react-dom": {
                    requiredVersion: dependencies["react-dom"],
                    singleton: true,
                },
            },
        }),
    ],
});
