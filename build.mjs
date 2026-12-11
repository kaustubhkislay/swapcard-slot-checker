import { build } from "esbuild";
import { readFile } from "node:fs/promises";
import { parse } from "graphql";

await build({
  entryPoints: ["src/index.js"],
  outfile: "extension/checker.js",
  bundle: true,
  loader: { ".css": "text" },
  target: "chrome120",
  plugins: [{
    name: "query-document",
    setup(builder) {
      builder.onLoad({ filter: /\.graphql$/ }, async ({ path }) => ({
        contents: JSON.stringify(parse(await readFile(path, "utf8"), { noLocation: true })),
        loader: "json"
      }));
    }
  }]
});
