import { DESIGN_CATEGORY_ROWS } from '../components/DesignCategoriesSection';
import { RESUME_SUBMIT_URL, WHATSAPP_CHANNEL_URL } from '../data/siteData';

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<{
    content: Array<{ type: 'text'; text: string }>;
  }>;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool?: (tool: WebMcpToolDefinition) => void;
  };
}

let registered = false;

export function registerWebMcpTools(onOpenHire?: (role?: string) => void) {
  if (typeof window === 'undefined' || registered) return;
  const nav = window.navigator as NavigatorWithModelContext;
  const registerTool = nav.modelContext?.registerTool;
  if (typeof registerTool !== 'function') return;

  registered = true;

  try {
    registerTool.call(nav.modelContext, {
      name: 'list_design_categories',
      description:
        'List all design recruitment categories covered by UXD Vault across Digital & Product and Creative, Visual & Specialised design.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => ({
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              DESIGN_CATEGORY_ROWS.map((row) => ({
                group: row.label,
                categories: row.items.map((item) => item.name),
              })),
              null,
              2,
            ),
          },
        ],
      }),
    });

    registerTool.call(nav.modelContext, {
      name: 'get_agency_info',
      description:
        'Return contact details, regional coverage, resume submission link, WhatsApp opportunities channel, and key pages for UXD Vault.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => ({
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                name: 'UXD Vault',
                website: 'https://uxdvault.com/',
                email: 'hello@uxdvault.com',
                regions: ['India', 'Gulf countries'],
                resumeSubmissionUrl: RESUME_SUBMIT_URL,
                whatsappChannelUrl: WHATSAPP_CHANNEL_URL,
                pages: {
                  about: 'https://uxdvault.com/about',
                  contact: 'https://uxdvault.com/contact',
                  terms: 'https://uxdvault.com/terms',
                  privacy: 'https://uxdvault.com/privacy',
                  llms: 'https://uxdvault.com/llms.txt',
                  sitemap: 'https://uxdvault.com/sitemap.xml',
                },
              },
              null,
              2,
            ),
          },
        ],
      }),
    });

    registerTool.call(nav.modelContext, {
      name: 'open_hiring_form',
      description:
        'Open the UXD Vault hiring inquiry form, optionally pre-selected with a design role.',
      inputSchema: {
        type: 'object',
        properties: {
          role: {
            type: 'string',
            description: 'Design role to pre-fill (for example, Product Designer).',
          },
        },
      },
      execute: async (args) => {
        const role = typeof args?.role === 'string' ? args.role : undefined;
        onOpenHire?.(role);
        return {
          content: [
            {
              type: 'text',
              text: role
                ? `Opened hiring inquiry form for ${role}.`
                : 'Opened UXD Vault hiring inquiry form.',
            },
          ],
        };
      },
    });
  } catch {
    // Gracefully ignore hosts with incompatible modelContext implementations
  }
}
