import { cpSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

const rootDirectory = fileURLToPath(new URL(".", import.meta.url));

function copyStaticSiteFiles(): Plugin {
  return {
    name: "copy-static-site-files",
    closeBundle() {
      const outputDirectory = resolve(rootDirectory, "dist");
      const pathsToCopy = ["assets", "projects", "Profile.pdf", "CNAME"];

      for (const path of pathsToCopy) {
        cpSync(resolve(rootDirectory, path), resolve(outputDirectory, path), {
          recursive: true,
        });
      }
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [copyStaticSiteFiles()],
});
