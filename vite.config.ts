import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function calculadoraPreviewPlugin() {
  const routes = {
    '/calculadora-rescisao': {
      script: 'scripts/calculadora.mjs',
      fn: 'paginaCalculadora',
      capa: 'dist/calculadora-rescisao/capa.png',
    },
    '/calculadora-seguro-desemprego': {
      script: 'scripts/calculadora-seguro-desemprego.mjs',
      fn: 'paginaCalculadoraSeguro',
      capa: 'dist/calculadora-seguro-desemprego/capa.png',
    },
    '/calculadora-ferias': {
      script: 'scripts/calculadora-ferias.mjs',
      fn: 'paginaCalculadoraFerias',
      capa: 'dist/calculadora-ferias/capa.png',
    },
    '/calculadora-decimo-terceiro': {
      script: 'scripts/calculadora-decimo-terceiro.mjs',
      fn: 'paginaCalculadoraDecimo',
      capa: 'dist/calculadora-decimo-terceiro/capa.png',
    },
    '/calculadora-fgts': {
      script: 'scripts/calculadora-fgts.mjs',
      fn: 'paginaCalculadoraFgts',
      capa: 'dist/calculadora-fgts/capa.png',
    },
    '/simulador-aposentadoria-salario-maternidade-rural': {
      script: 'scripts/simulador-rural.mjs',
      fn: 'paginaSimuladorRural',
      capa: 'dist/simulador-aposentadoria-salario-maternidade-rural/capa.png',
    },
    '/calculadora-adicional-noturno': {
      script: 'scripts/calculadora-adicional-noturno.mjs',
      fn: 'paginaCalculadoraNoturno',
      capa: 'dist/calculadora-adicional-noturno/capa.png',
    },
    '/calculadora-beneficio-inss': {
      script: 'scripts/calculadora-inss.mjs',
      fn: 'paginaCalculadoraInss',
      capa: 'dist/calculadora-beneficio-inss/capa.png',
    },
    '/calculadora-conta-agua-energia': {
      script: 'scripts/calculadora-agua-energia.mjs',
      fn: 'paginaCalculadoraAguaEnergia',
      capa: 'dist/calculadora-conta-agua-energia/capa.png',
    },
    '/simulador-bpc-deficiencia': {
      script: 'scripts/simulador-bpc.mjs',
      fn: 'paginaSimuladorBpc',
      capa: 'dist/simulador-bpc-deficiencia/capa.png',
    },
    '/montador-escala-5x2': {
      script: 'scripts/montador-escala.mjs',
      fn: 'paginaMontadorEscala',
      capa: 'dist/montador-escala-5x2/capa.png',
    },
    '/ferramentas': {
      script: 'scripts/ferramentas.mjs',
      fn: 'paginaFerramentas',
      capa: 'dist/ferramentas/capa.png',
    },
  };

  return {
    name: 'calculadora-preview',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const rawUrl = (req.url || '').split('?')[0];
        const normalized = rawUrl.endsWith('/') && rawUrl.length > 1 ? rawUrl.slice(0, -1) : rawUrl;

        for (const [base, cfg] of Object.entries(routes)) {
          if (rawUrl === `${base}/capa.png`) {
            const capaPath = path.resolve(__dirname, cfg.capa);
            if (fs.existsSync(capaPath)) {
              res.setHeader('Content-Type', 'image/png');
              fs.createReadStream(capaPath).pipe(res);
              return;
            }
            return next();
          }
          if (normalized === base) {
            try {
              const stamp = Date.now();
              const calcUrl = pathToFileURL(path.resolve(__dirname, cfg.script)).href + `?t=${stamp}`;
              const layoutUrl = pathToFileURL(path.resolve(__dirname, 'scripts/build-articles.mjs')).href;
              const [calcMod, { head, topo, rodape, cardAutor, SITE, SITE_URL, esc }] = await Promise.all([
                import(calcUrl),
                import(layoutUrl),
              ]);
              const render = calcMod[cfg.fn];
              const html = render({ head, topo, rodape, cardAutor, SITE, SITE_URL, esc });
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(html);
              return;
            } catch (err) {
              return next(err);
            }
          }
        }
        return next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), calculadoraPreviewPlugin()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        },
        dedupe: ['react', 'react-dom'],
      },
      optimizeDeps: {
        include: ['react', 'react-dom', 'react-dom/client', 'lucide-react', 'marked'],
      },
    };
});
