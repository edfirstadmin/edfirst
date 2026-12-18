import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

const IMAGE_EXT_RE = /\.(jpe?g|png|gif|webp|avif|svg)$/i;
const PDF_EXT_RE = /\.pdf$/i;

const encodeAssetSegment = (segment: string) =>
  encodeURI(segment).replace(/#/g, "%23").replace(/\?/g, "%3F");

interface AssetSource {
  dir: string;
  urlPrefix: string;
}

interface ManifestConfig {
  sources: AssetSource[];
  extRe?: RegExp;
}

function collectFiles(dir: string, urlPrefix: string, extRe: RegExp): string[] {
  if (!fs.existsSync(dir)) return [];

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    let isDir = entry.isDirectory();
    let isFile = entry.isFile();

    if (entry.isSymbolicLink()) {
      try {
        const stat = fs.statSync(fullPath);
        isDir = stat.isDirectory();
        isFile = stat.isFile();
      } catch {
        continue;
      }
    }

    if (isDir) {
      results.push(...collectFiles(fullPath, `${urlPrefix}/${encodeAssetSegment(entry.name)}`, extRe));
    } else if (isFile && extRe.test(entry.name)) {
      results.push(`${urlPrefix}/${encodeAssetSegment(entry.name)}`);
    }
  }

  return results;
}

function normalizeReservedPathChars(
  req: { url?: string },
  _res: unknown,
  next: () => void
) {
  if (req.url && /%26|%2C/i.test(req.url)) {
    const [pathname, search] = req.url.split("?");
    const normalizedPath = pathname.replace(/%26/gi, "&").replace(/%2C/gi, ",");
    req.url = search !== undefined ? `${normalizedPath}?${search}` : normalizedPath;
  }
  next();
}

function publicAssetManifestPlugin(manifests: Record<string, ManifestConfig>): Plugin {
  const resolvedIds = new Map<string, string>(
    Object.keys(manifests).map((virtualId) => [`\0${virtualId}`, virtualId])
  );

  const getFiles = (virtualId: string) => {
    const { sources, extRe = IMAGE_EXT_RE } = manifests[virtualId];
    return sources
      .flatMap(({ dir, urlPrefix }) => collectFiles(dir, urlPrefix, extRe))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
  };

  return {
    name: "public-asset-manifest-plugin",
    resolveId(id) {
      if (id in manifests) {
        return `\0${id}`;
      }
    },
    load(id) {
      const virtualId = resolvedIds.get(id);
      if (virtualId) {
        return `export default ${JSON.stringify(getFiles(virtualId))};`;
      }
    },
    configureServer(server) {
      server.middlewares.use(normalizeReservedPathChars);

      const onFileChange = (filePath: string) => {
        for (const [resolvedId, virtualId] of resolvedIds.entries()) {
          const matches = manifests[virtualId].sources.some(({ dir }) =>
            filePath.startsWith(dir + path.sep)
          );
          if (!matches) continue;
          const mod = server.moduleGraph.getModuleById(resolvedId);
          if (mod) {
            server.moduleGraph.invalidateModule(mod);
            server.ws.send({ type: "full-reload" });
          }
        }
      };

      server.watcher.on("add", onFileChange);
      server.watcher.on("unlink", onFileChange);
    },
    configurePreviewServer(server) {
      server.middlewares.use(normalizeReservedPathChars);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    proxy: {
      "/api/offerings.xlsx": {
        target: "https://edfirstadmin-my.sharepoint.com",
        changeOrigin: true,
        secure: true,
        rewrite: () =>
          "/:x:/g/personal/admin_edfirst_in/IQCu2RUdpZBPQpgPaUCSoQNWAUpOWYPNfVEARX-dshwey9I?download=1",
      },
    },
  },
  plugins: [
    react(),
    publicAssetManifestPlugin({
      "virtual:gallery-images": {
        sources: [
          { dir: path.resolve(__dirname, "public/gallery"), urlPrefix: "/gallery" },
          { dir: path.resolve(__dirname, "public/edfirst-data/gallery"), urlPrefix: "/edfirst-data/gallery" },
        ],
      },
      "virtual:splash-images": {
        sources: [
          { dir: path.resolve(__dirname, "public/splash_images"), urlPrefix: "/splash_images" },
          { dir: path.resolve(__dirname, "public/edfirst-data/splash_images"), urlPrefix: "/edfirst-data/splash_images" },
        ],
      },
      "virtual:journal-pdfs": {
        sources: [
          { dir: path.resolve(__dirname, "public/edfirst-data/journls_pdf"), urlPrefix: "/edfirst-data/journls_pdf" },
        ],
        extRe: PDF_EXT_RE,
      },
    }),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "./runtimeConfig": "./runtimeConfig.browser",
    },
  },
  build: {
    outDir: "dist",
  },
}));
