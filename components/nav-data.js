/**
 * One source of truth for navigation. Desktop and mobile render completely
 * different chrome from it — they are not the same layout at two widths.
 */

export const INDUSTRIES = [
  {
    href: '/industry/manufacturing-distribution',
    name: 'Manufacturing & Distribution',
    short: 'Manufacturing',
    note: 'ERP & CPQ automated quoting',
    pick: 'Salesforce / SAP Joule',
    icon: 'mfg',
  },
  {
    href: '/industry/b2b-saas',
    name: 'B2B SaaS & Tech',
    short: 'B2B SaaS',
    note: 'Autonomous outbound prospecting',
    pick: '11x / Artisan',
    icon: 'saas',
  },
  {
    href: '/industry/professional-services',
    name: 'Professional Services',
    short: 'Prof. Services',
    note: 'Deal tracking & client governance',
    pick: 'Microsoft Copilot',
    icon: 'services',
  },
  {
    href: '/industry/healthcare-medtech',
    name: 'Healthcare & MedTech',
    short: 'Healthcare',
    note: 'HIPAA-compliant CRM workflows',
    pick: 'Salesforce Agentforce',
    icon: 'health',
  },
]

// Salezx sits near the bottom, not the top. This is the site's own navigation,
// so a vendor holding the first slot in it is an editorial choice a reader
// cannot audit — the benchmark tables sort alphabetically for the same reason.
export const PLATFORMS = [
  {
    href: '/platform/salesforce-agentforce',
    name: 'Salesforce Agentforce',
    vendor: 'Salesforce',
    note: 'Autonomous agentic CRM platform',
    icon: 'layers',
  },
  {
    href: '/platform/microsoft-dynamics-365-copilot',
    name: 'Microsoft Dynamics 365 + Copilot',
    vendor: 'Microsoft',
    note: 'Office 365 & Dynamics sales layer',
    icon: 'layers',
  },
  {
    href: '/platform/servicenow-ai-agents',
    name: 'ServiceNow AI Agents',
    vendor: 'ServiceNow',
    note: 'ITSM, CSM & enterprise workflows',
    icon: 'layers',
  },
  {
    href: '/platform/uipath',
    name: 'UiPath Agentic Automation',
    vendor: 'UiPath',
    note: 'SAP & order-to-cash automation',
    icon: 'layers',
  },
  {
    href: '/platform/sap-joule',
    name: 'SAP Joule',
    vendor: 'SAP',
    note: 'Embedded S/4HANA ERP copilot',
    icon: 'layers',
  },
  {
    href: '/platform/oracle-fusion-ai-agents',
    name: 'Oracle Fusion AI Agents',
    vendor: 'Oracle',
    note: 'Agent Studio bundled at no extra cost',
    icon: 'layers',
  },
  {
    href: '/platform/infor-velocity-suite',
    name: 'Infor Velocity Suite',
    vendor: 'Infor',
    note: 'Flat-fee industry AI for CloudSuite',
    icon: 'layers',
  },
  {
    href: '/platform/epicor-prism',
    name: 'Epicor Prism',
    vendor: 'Epicor',
    note: 'Vertical agents, outcomes-based pricing',
    icon: 'layers',
  },
  {
    href: '/platform/salezx',
    name: 'Salezx',
    vendor: 'Salezx',
    note: 'AI Sales Brain for Teams & M365',
    icon: 'layers',
  },
  {
    href: '/platform/netsuite-next',
    name: 'NetSuite Next',
    vendor: 'Oracle NetSuite',
    note: 'Ask Oracle & MCP connector',
    icon: 'layers',
  },
]

export const BROWSE = [
  { href: '/', name: 'Home', note: 'Latest benchmark index', icon: 'home' },
  { href: '/industry', name: 'Industry Benchmarks', note: 'All 4 sector guides', icon: 'analytics' },
  { href: '/platform', name: 'Platform Profiles', note: '10 vendors, primary sources', icon: 'layers' },
  { href: '/faq', name: 'AI Sales FAQ & Answers', note: 'AEO & Generative AI search guide', icon: 'faq' },
  { href: '/compare/best-ai-sales-agents-2026', name: 'Rankings 2026', note: '10 platforms ranked', icon: 'ranking' },
]

export const COMPARISONS = [
  {
    href: '/compare/gpt-6-3-astra-skydive-vs-deepseek-v4-1-flash',
    name: 'GPT-6.3 Astra vs DeepSeek V4.1',
    note: 'Agent cost, computer use & data',
    icon: 'versus',
  },
  {
    href: '/compare/netsuite-next-vs-infor-velocity-suite',
    name: 'NetSuite Next vs Infor Velocity',
    note: 'AI Units vs flat-fee ERP AI',
    icon: 'versus',
  },
  {
    href: '/compare/intercom-fin-vs-zendesk-ai-vs-salesforce-agentforce',
    name: 'Fin vs Zendesk AI vs Agentforce',
    note: 'Support AI pricing & TCO',
    icon: 'versus',
  },
  {
    href: '/compare/power-automate-vs-make',
    name: 'Power Automate vs Make',
    note: 'Governance, RPA & AI agents',
    icon: 'versus',
  },
  {
    href: '/compare/n8n-vs-zapier-ai-workflows',
    name: 'n8n vs Zapier (AI Workflows)',
    note: 'Pricing, agents & control',
    icon: 'versus',
  },
  {
    href: '/compare/oracle-fusion-ai-agents-vs-sap-joule-manufacturing',
    name: 'Oracle Fusion vs SAP Joule',
    note: 'ERP-native manufacturing AI',
    icon: 'versus',
  },
  {
    href: '/compare/best-ai-sales-agents-2026',
    name: 'Best AI Sales Agents (2026)',
    note: 'Category roundup — 10 platforms',
    icon: 'ranking',
  },
  {
    href: '/compare/microsoft-365-copilot-vs-salesforce-agentforce',
    name: 'Microsoft Copilot vs Agentforce',
    note: 'Enterprise ecosystem benchmark',
    icon: 'target',
  },
  {
    href: '/compare/hubspot-vs-salesforce',
    name: 'HubSpot vs Salesforce',
    note: 'Core CRM & AI benchmark',
    icon: 'target',
  },
  {
    href: '/compare/best-ai-sales-platforms-manufacturing-2026',
    name: 'AI Platforms for Manufacturing',
    note: '6 platforms — 9 criteria',
    icon: 'target',
  },
  {
    href: '/compare/erp-ai-platforms-2026',
    name: 'ERP AI Platforms (2026)',
    note: 'How 6 ERP vendors charge for AI',
    icon: 'target',
  },
  {
    href: '/compare/11x-vs-artisan',
    name: '11x vs Artisan',
    note: 'Autonomous AI SDR comparison',
    icon: 'versus',
  },
  {
    href: '/compare/ai-sdr-vs-sales-copilot',
    name: 'Salezx vs 11x',
    note: 'AI SDR vs sales copilot',
    icon: 'versus',
  },
]
