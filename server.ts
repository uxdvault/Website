import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProd = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT || 3000);
const SITE_URL = (process.env.APP_URL || 'https://uxdvault.com').replace(/\/$/, '');

const LINK_HEADER = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</sitemap.xml>; rel="sitemap"; type="application/xml"',
  '</.well-known/mcp/server-card.json>; rel="service-meta"; type="application/json"',
].join(', ');

const DESIGN_CATEGORIES = {
  digitalAndProduct: [
    'Product Designers',
    'UI/UX Designers',
    'UX Designers',
    'UI Designers',
    'Web Designers',
    'Website Designers',
    'UX Researchers',
    'Interaction Designers',
    'Design System Designers',
    'Mobile App Designers',
    'SaaS Product Designers',
    'AI Product Designers',
    'AI-Native Designers',
    'UX Writers',
    'Information Architects',
    'Service Designers',
    'Accessibility Designers',
    'No-Code Designers',
  ],
  creativeVisualAndSpecialised: [
    'Graphic Designers',
    'Visual Designers',
    'Brand Identity Designers',
    'Logo Designers',
    'Motion Graphics Designers',
    '2D Animators',
    '3D Designers',
    'Packaging Designers',
    'Presentation Designers',
    'Illustration Designers',
    'Social Media Designers',
    'Art Directors',
    'Creative Directors',
    'Industrial Designers',
    'Product Designers – Physical Products',
    'Interior Designers',
    'Fashion Designers',
    'Game UI Designers',
    'Game Designers',
    'Video Editors',
    'Marketing Designers',
    'Creative Strategists',
  ],
};

const ROUTE_META: Record<
  string,
  { title: string; description: string; heading: string; summary: string; markdown: string }
> = {
  '/about': {
    title: 'About UXD Vault — Designer-Focused Recruitment Agency',
    description:
      'Learn how UXD Vault helps companies across India and Gulf countries hire portfolio-reviewed design professionals.',
    heading: 'About UXD Vault',
    summary:
      'UXD Vault is a designer-focused recruitment agency built exclusively for hiring design professionals across India and the Gulf countries. Every candidate portfolio is reviewed before shortlisting so product teams spend time only on strong fits.',
    markdown: `# About UXD Vault\n\nUXD Vault is a designer-focused recruitment agency built exclusively for design hiring across India and the Gulf countries.\n\n- **Focus**: Design roles exclusively (6,000+ design candidates)\n- **Method**: Portfolio-first screening by recruiters who understand design\n- **Contact**: [hello@uxdvault.com](mailto:hello@uxdvault.com)\n- **Home**: ${SITE_URL}/\n`,
  },
  '/contact': {
    title: 'Contact UXD Vault — Hiring & Designer Inquiries',
    description:
      'Reach UXD Vault at hello@uxdvault.com to hire designers, submit your resume, or explore opportunities on WhatsApp.',
    heading: 'Contact UXD Vault',
    summary:
      'Hiring inquiries: hello@uxdvault.com. Designers can submit their resume at https://forms.gle/NrugqyMoK3s7EbzbA or follow live roles on WhatsApp at https://whatsapp.com/channel/0029VbBgYUn2Jl84hEdz6l1H.',
    markdown: `# Contact UXD Vault\n\n- **Hiring inquiries**: [hello@uxdvault.com](mailto:hello@uxdvault.com)\n- **Submit your resume (Designers)**: https://forms.gle/NrugqyMoK3s7EbzbA\n- **Explore opportunities (WhatsApp)**: https://whatsapp.com/channel/0029VbBgYUn2Jl84hEdz6l1H\n- **Regions served**: India and Gulf countries\n`,
  },
  '/terms': {
    title: 'Terms of Service — UXD Vault',
    description:
      'Terms governing use of the UXD Vault website, hiring inquiries, and candidate submissions.',
    heading: 'Terms of Service',
    summary:
      'By using uxdvault.com, you agree to provide accurate inquiry information, respect candidate portfolio rights, and refrain from automated abuse or unauthorized scraping of private submissions.',
    markdown: `# Terms of Service — UXD Vault\n\nEffective 2026. Use of uxdvault.com is governed by standard fair-use principles:\n\n1. Submit accurate company and role details when requesting design talent.\n2. Portfolio materials shared during recruitment remain the intellectual property of their creators.\n3. For questions, contact [hello@uxdvault.com](mailto:hello@uxdvault.com).\n`,
  },
  '/privacy': {
    title: 'Privacy Policy — UXD Vault',
    description:
      'How UXD Vault collects, uses, and protects hiring inquiry and designer submission data.',
    heading: 'Privacy Policy',
    summary:
      'UXD Vault uses hiring inquiries and candidate submissions strictly to match design talent with relevant companies. We do not sell personal contact information. Email hello@uxdvault.com to request updates or deletion.',
    markdown: `# Privacy Policy — UXD Vault\n\nEffective 2026. UXD Vault respects candidate and company privacy:\n\n1. Information submitted through hiring forms or resume links is used only for recruitment matching.\n2. We do not sell contact details or portfolio data to third parties.\n3. Request access, correction, or deletion anytime via [hello@uxdvault.com](mailto:hello@uxdvault.com).\n`,
  },
};

function readPublicFile(relativePath: string): string {
  const candidates = [
    path.resolve(__dirname, 'dist', relativePath),
    path.resolve(__dirname, 'public', relativePath),
  ];
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, 'utf-8');
    }
  }
  return '';
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function injectRouteMeta(html: string, routePath: string): string {
  const meta = ROUTE_META[routePath];
  if (!meta) return html;

  const canonical = `${SITE_URL}${routePath}`;
  let updated = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(meta.title)}</title>`,
  );
  updated = updated.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
  );
  updated = updated.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  );
  updated = updated.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
  );
  updated = updated.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
  );
  updated = updated.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
  );
  updated = updated.replace(
    /<div id="root">[\s\S]*?<\/div>\s*<script type="module"/i,
    `<div id="root"><header><a href="/">UXD Vault</a> · <a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/terms">Terms</a> · <a href="/privacy">Privacy</a></header><main><h1>${escapeHtml(meta.heading)}</h1><p>${escapeHtml(meta.summary)}</p><p><a href="mailto:hello@uxdvault.com">hello@uxdvault.com</a></p></main></div>\n    <script type="module"`,
  );
  return updated;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Emit RFC 8288 discovery Link headers on HTML & root routes
  app.use((req, res, next) => {
    if (req.method === 'GET' || req.method === 'HEAD') {
      res.setHeader('Link', LINK_HEADER);
      res.setHeader('Vary', 'Accept');
    }
    next();
  });

  // Explicit agent-discovery endpoints
  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain; charset=utf-8').send(readPublicFile('robots.txt'));
  });

  app.get('/sitemap.xml', (_req, res) => {
    res.type('application/xml; charset=utf-8').send(readPublicFile('sitemap.xml'));
  });

  app.get('/llms.txt', (_req, res) => {
    res.type('text/plain; charset=utf-8').send(readPublicFile('llms.txt'));
  });

  app.get('/index.md', (_req, res) => {
    res.type('text/markdown; charset=utf-8').send(readPublicFile('index.md'));
  });

  app.get('/.well-known/mcp/server-card.json', (_req, res) => {
    res
      .type('application/json; charset=utf-8')
      .send(readPublicFile('.well-known/mcp/server-card.json'));
  });

  // Lightweight MCP Streamable HTTP / JSON-RPC endpoint referenced by server-card.json
  app.get('/api/mcp', (_req, res) => {
    res
      .type('application/json; charset=utf-8')
      .send(readPublicFile('.well-known/mcp/server-card.json'));
  });

  app.post('/api/mcp', (req, res) => {
    const body = req.body ?? {};
    const id = body.id ?? null;
    const method = body.method ?? '';

    if (method === 'initialize') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2025-03-26',
          serverInfo: { name: 'uxd-vault-mcp', version: '1.0.0' },
          capabilities: { tools: { listChanged: false } },
        },
      });
      return;
    }

    if (method === 'tools/list') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          tools: [
            {
              name: 'list_design_categories',
              description:
                'List UXD Vault digital, product, creative, visual, and specialised design categories.',
              inputSchema: { type: 'object', properties: {} },
            },
            {
              name: 'get_agency_info',
              description:
                'Return structured contact email, regions, resume submission URL, and WhatsApp channel URL.',
              inputSchema: { type: 'object', properties: {} },
            },
            {
              name: 'submit_hiring_inquiry',
              description:
                'Validate and acknowledge a structured hiring inquiry for UXD Vault.',
              inputSchema: {
                type: 'object',
                required: ['company', 'role', 'email'],
                properties: {
                  company: { type: 'string' },
                  role: { type: 'string' },
                  email: { type: 'string' },
                  experience: { type: 'string' },
                },
              },
            },
          ],
        },
      });
      return;
    }

    if (method === 'tools/call') {
      const toolName = body.params?.name;
      const args = body.params?.arguments ?? {};
      if (toolName === 'list_design_categories') {
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(DESIGN_CATEGORIES, null, 2) }],
          },
        });
        return;
      }
      if (toolName === 'get_agency_info') {
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    name: 'UXD Vault',
                    url: `${SITE_URL}/`,
                    email: 'hello@uxdvault.com',
                    regions: ['India', 'Gulf countries'],
                    resumeSubmissionUrl: 'https://forms.gle/NrugqyMoK3s7EbzbA',
                    whatsappChannelUrl:
                      'https://whatsapp.com/channel/0029VbBgYUn2Jl84hEdz6l1H',
                  },
                  null,
                  2,
                ),
              },
            ],
          },
        });
        return;
      }
      if (toolName === 'submit_hiring_inquiry') {
        if (!args.company || !args.role || !args.email) {
          res.status(400).json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: 'company, role, and email are required.' },
          });
          return;
        }
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: `Inquiry prepared for ${String(args.company)} (${String(args.role)}). Send directly to hello@uxdvault.com to confirm.`,
              },
            ],
          },
        });
        return;
      }
    }

    res.status(404).json({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Unknown method: ${String(method)}` },
    });
  });

  // Accept: text/markdown content negotiation for agents requesting Markdown
  app.use((req, res, next) => {
    const accept = (req.headers.accept || '').toLowerCase();
    const wantsMarkdown =
      accept.includes('text/markdown') &&
      !req.path.startsWith('/api/') &&
      !req.path.startsWith('/src/') &&
      !req.path.startsWith('/assets/') &&
      !req.path.startsWith('/@');

    if (wantsMarkdown && (req.method === 'GET' || req.method === 'HEAD')) {
      const routeMeta = ROUTE_META[req.path];
      if (routeMeta) {
        res.type('text/markdown; charset=utf-8').send(routeMeta.markdown);
        return;
      }
      if (req.path === '/' || req.path === '/index.html') {
        res.type('text/markdown; charset=utf-8').send(readPublicFile('index.md'));
        return;
      }
    }
    next();
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        res
          .status(200)
          .setHeader('Content-Type', 'text/html; charset=utf-8')
          .send(injectRouteMeta(transformed, req.path));
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));

    app.get('*', (req, res) => {
      const rawHtml = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
      res
        .status(200)
        .setHeader('Content-Type', 'text/html; charset=utf-8')
        .send(injectRouteMeta(rawHtml, req.path));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`UXD Vault server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
