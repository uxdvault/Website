import {
  Accessibility,
  Armchair,
  Blocks,
  Box,
  Compass,
  Cpu,
  Film,
  Gamepad2,
  Globe,
  Layers,
  Layout,
  LayoutGrid,
  Lightbulb,
  Megaphone,
  MessageSquareText,
  Monitor,
  MousePointerClick,
  Package,
  Palette,
  PenTool,
  Presentation,
  Search,
  Share2,
  Shirt,
  Smartphone,
  Sparkles,
  Type,
  Users,
  Video,
  Wand2,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export interface DesignCategoryCardItem {
  id: string;
  name: string;
  descriptor: string;
  icon: LucideIcon;
  accent: string;
}

const ROW_01_DIGITAL_PRODUCT: DesignCategoryCardItem[] = [
  {
    id: 'product-designers',
    name: 'Product Designers',
    descriptor: 'End-to-end digital products',
    icon: Layers,
    accent: '#B9CCF5',
  },
  {
    id: 'ui-ux-designers',
    name: 'UI/UX Designers',
    descriptor: 'Interfaces & user journeys',
    icon: Layout,
    accent: '#E9C5D6',
  },
  {
    id: 'ux-designers',
    name: 'UX Designers',
    descriptor: 'Flows, wireframes & usability',
    icon: Workflow,
    accent: '#BDE46C',
  },
  {
    id: 'ui-designers',
    name: 'UI Designers',
    descriptor: 'Visual craft & pixel precision',
    icon: Palette,
    accent: '#F5C5A7',
  },
  {
    id: 'web-designers',
    name: 'Web Designers',
    descriptor: 'Marketing & editorial sites',
    icon: Globe,
    accent: '#B9CCF5',
  },
  {
    id: 'website-designers',
    name: 'Website Designers',
    descriptor: 'Responsive web experiences',
    icon: Monitor,
    accent: '#E9C5D6',
  },
  {
    id: 'ux-researchers',
    name: 'UX Researchers',
    descriptor: 'Discovery & usability testing',
    icon: Search,
    accent: '#BDE46C',
  },
  {
    id: 'interaction-designers',
    name: 'Interaction Designers',
    descriptor: 'Micro-interactions & motion',
    icon: MousePointerClick,
    accent: '#F5C5A7',
  },
  {
    id: 'design-system-designers',
    name: 'Design System Designers',
    descriptor: 'Tokens & component libraries',
    icon: Blocks,
    accent: '#B9CCF5',
  },
  {
    id: 'mobile-app-designers',
    name: 'Mobile App Designers',
    descriptor: 'iOS & Android product UX',
    icon: Smartphone,
    accent: '#E9C5D6',
  },
  {
    id: 'saas-product-designers',
    name: 'SaaS Product Designers',
    descriptor: 'B2B dashboards & workflows',
    icon: LayoutGrid,
    accent: '#BDE46C',
  },
  {
    id: 'ai-product-designers',
    name: 'AI Product Designers',
    descriptor: 'Human-centered AI interfaces',
    icon: Cpu,
    accent: '#F5C5A7',
  },
  {
    id: 'ai-native-designers',
    name: 'AI-Native Designers',
    descriptor: 'AI-accelerated design craft',
    icon: Sparkles,
    accent: '#B9CCF5',
  },
  {
    id: 'ux-writers',
    name: 'UX Writers',
    descriptor: 'Product copy & microcopy',
    icon: MessageSquareText,
    accent: '#E9C5D6',
  },
  {
    id: 'information-architects',
    name: 'Information Architects',
    descriptor: 'Taxonomy & navigation systems',
    icon: Compass,
    accent: '#BDE46C',
  },
  {
    id: 'service-designers',
    name: 'Service Designers',
    descriptor: 'Omnichannel customer journeys',
    icon: Users,
    accent: '#F5C5A7',
  },
  {
    id: 'accessibility-designers',
    name: 'Accessibility Designers',
    descriptor: 'Inclusive WCAG experiences',
    icon: Accessibility,
    accent: '#B9CCF5',
  },
  {
    id: 'no-code-designers',
    name: 'No-Code Designers',
    descriptor: 'Webflow, Framer & rapid builds',
    icon: Wand2,
    accent: '#E9C5D6',
  },
];

const ROW_02_CREATIVE_SPECIALISED: DesignCategoryCardItem[] = [
  {
    id: 'graphic-designers',
    name: 'Graphic Designers',
    descriptor: 'Print, digital & campaign design',
    icon: PenTool,
    accent: '#E9C5D6',
  },
  {
    id: 'visual-designers',
    name: 'Visual Designers',
    descriptor: 'Cohesive digital visual language',
    icon: Palette,
    accent: '#B9CCF5',
  },
  {
    id: 'brand-identity-designers',
    name: 'Brand Identity Designers',
    descriptor: 'Identity systems & guidelines',
    icon: Sparkles,
    accent: '#F5C5A7',
  },
  {
    id: 'logo-designers',
    name: 'Logo Designers',
    descriptor: 'Marks, monograms & wordmarks',
    icon: Type,
    accent: '#BDE46C',
  },
  {
    id: 'motion-graphics-designers',
    name: 'Motion Graphics Designers',
    descriptor: 'Animated brand & UI storytelling',
    icon: Film,
    accent: '#B9CCF5',
  },
  {
    id: '2d-animators',
    name: '2D Animators',
    descriptor: 'Character & explainer animation',
    icon: Workflow,
    accent: '#E9C5D6',
  },
  {
    id: '3d-designers',
    name: '3D Designers',
    descriptor: 'Renders, scenes & visual assets',
    icon: Box,
    accent: '#F5C5A7',
  },
  {
    id: 'packaging-designers',
    name: 'Packaging Designers',
    descriptor: 'Retail, structural & label design',
    icon: Package,
    accent: '#BDE46C',
  },
  {
    id: 'presentation-designers',
    name: 'Presentation Designers',
    descriptor: 'Pitch decks & executive narratives',
    icon: Presentation,
    accent: '#B9CCF5',
  },
  {
    id: 'illustration-designers',
    name: 'Illustration Designers',
    descriptor: 'Editorial & custom illustrations',
    icon: PenTool,
    accent: '#E9C5D6',
  },
  {
    id: 'social-media-designers',
    name: 'Social Media Designers',
    descriptor: 'Campaign & social content systems',
    icon: Share2,
    accent: '#F5C5A7',
  },
  {
    id: 'art-directors',
    name: 'Art Directors',
    descriptor: 'Visual direction & craft standards',
    icon: Lightbulb,
    accent: '#BDE46C',
  },
  {
    id: 'creative-directors',
    name: 'Creative Directors',
    descriptor: 'Brand vision & team leadership',
    icon: Compass,
    accent: '#B9CCF5',
  },
  {
    id: 'industrial-designers',
    name: 'Industrial Designers',
    descriptor: 'Hardware, form & ergonomics',
    icon: Box,
    accent: '#E9C5D6',
  },
  {
    id: 'physical-product-designers',
    name: 'Product Designers – Physical Products',
    descriptor: 'Concept to manufacturing craft',
    icon: Layers,
    accent: '#F5C5A7',
  },
  {
    id: 'interior-designers',
    name: 'Interior Designers',
    descriptor: 'Commercial & spatial environments',
    icon: Armchair,
    accent: '#BDE46C',
  },
  {
    id: 'fashion-designers',
    name: 'Fashion Designers',
    descriptor: 'Apparel, textiles & collections',
    icon: Shirt,
    accent: '#B9CCF5',
  },
  {
    id: 'game-ui-designers',
    name: 'Game UI Designers',
    descriptor: 'HUDs, menus & player flows',
    icon: Layout,
    accent: '#E9C5D6',
  },
  {
    id: 'game-designers',
    name: 'Game Designers',
    descriptor: 'Mechanics, levels & experiences',
    icon: Gamepad2,
    accent: '#F5C5A7',
  },
  {
    id: 'video-editors',
    name: 'Video Editors',
    descriptor: 'Narrative cuts, pacing & reels',
    icon: Video,
    accent: '#BDE46C',
  },
  {
    id: 'marketing-designers',
    name: 'Marketing Designers',
    descriptor: 'Growth ads & launch campaigns',
    icon: Megaphone,
    accent: '#B9CCF5',
  },
  {
    id: 'creative-strategists',
    name: 'Creative Strategists',
    descriptor: 'Concept framing & brand positioning',
    icon: Lightbulb,
    accent: '#E9C5D6',
  },
];

export const DESIGN_CATEGORY_ROWS = [
  {
    id: 'digital-product',
    label: 'Digital & Product Design',
    items: ROW_01_DIGITAL_PRODUCT,
    trackClass: 'uxd-cat-track-ltr',
  },
  {
    id: 'creative-specialised',
    label: 'Creative, Visual & Specialised Design',
    items: ROW_02_CREATIVE_SPECIALISED,
    trackClass: 'uxd-cat-track-rtl',
  },
] as const;

function CategoryCard({
  item,
  duplicate = false,
}: {
  item: DesignCategoryCardItem;
  duplicate?: boolean;
}) {
  const Icon = item.icon;

  return (
    <div className="shrink-0 pr-3 sm:pr-4">
      <div
        aria-hidden={duplicate ? true : undefined}
        className="group flex h-[78px] w-max shrink-0 items-center gap-3.5 rounded-[20px] border border-white/10 bg-[#101010] px-4 text-left transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#161616] sm:h-[88px] sm:gap-4 sm:rounded-[22px] sm:px-5"
      >
        <span
          className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] bg-white/[0.06] text-white/90 transition-colors duration-200 group-hover:text-[#080808] sm:h-11 sm:w-11 sm:rounded-[14px]"
          style={{
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            style={{ backgroundColor: item.accent }}
          />
          <Icon className="relative z-10 h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={1.7} />
        </span>

        <div className="flex min-w-0 flex-col justify-center pr-1">
          <span className="whitespace-nowrap text-[14px] font-medium leading-tight tracking-[-0.015em] text-white sm:text-[15.5px]">
            {item.name}
          </span>
          <span className="mt-1 whitespace-nowrap text-[11.5px] leading-tight text-[#A3A3A3] sm:text-[12px]">
            {item.descriptor}
          </span>
        </div>
      </div>
    </div>
  );
}

export function DesignCategoriesSection() {
  return (
    <section
      id="categories"
      aria-labelledby="design-categories-heading"
      className="relative scroll-mt-24 overflow-x-clip border-t border-white/[0.08] bg-[#060705] py-20 lg:py-28"
    >
      {/* Center-Aligned Section Heading */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[740px] text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
            Design Talent Categories
          </p>
          <h2
            id="design-categories-heading"
            className="mt-3 text-balance font-['Hanken_Grotesk',Poppins,sans-serif] text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[50px]"
          >
            Find the Right Design Talent for Every{' '}
            <span className="font-serif text-[1.12em] font-normal italic text-[#E5E5E5]">
              Creative Need
            </span>
            .
          </h2>
          <p className="mx-auto mt-4 max-w-[630px] text-[15px] leading-[1.65] text-[#A3A3A3] sm:text-[16px]">
            From Product and UI/UX to Branding, Motion and Industrial Design, discover
            specialised creative professionals for your team across India and the Gulf
            countries.
          </p>
        </div>
      </div>

      {/* Two Opposite-Direction Infinite Scrolling Category Rows */}
      <div className="mt-12 flex flex-col gap-4 sm:mt-14 sm:gap-5">
        {DESIGN_CATEGORY_ROWS.map((row) => (
          <div
            key={row.id}
            aria-label={row.label}
            className="uxd-cat-row uxd-mobile-marquee-mask w-full overflow-x-auto overflow-y-hidden [-ms-overflow-style:none] [scrollbar-width:none] md:overflow-hidden [&::-webkit-scrollbar]:hidden"
          >
            <div className={`${row.trackClass} flex w-max items-center py-1`}>
              {row.items.map((item) => (
                <CategoryCard key={item.id} item={item} />
              ))}
              {row.items.map((item) => (
                <CategoryCard key={`${item.id}-dup`} item={item} duplicate />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
