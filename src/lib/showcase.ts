/**
 * The groups on the /components page, in page order, with the registry keys
 * shown in each: all 70 components in component-registry.json. The page
 * reads this list. The sections are shown full width, without a Specimen.
 */
export const showcaseGroups = [
  { id: 'form', title: 'Form', keys: ['button', 'input', 'textarea', 'select', 'checkbox', 'radio', 'switch', 'toggle-group'] },
  { id: 'data-display', title: 'Data display', keys: ['card', 'badge', 'avatar', 'avatar-group', 'table', 'pagination', 'progress', 'skeleton', 'carousel', 'google-map'] },
  { id: 'feedback', title: 'Feedback', keys: ['alert', 'toast', 'tooltip', 'spinner'] },
  { id: 'overlay', title: 'Overlay', keys: ['dialog', 'sheet', 'dropdown', 'popover', 'tabs', 'vertical-tabs', 'accordion'] },
  { id: 'content', title: 'Content and layout', keys: ['code-block', 'kbd', 'separator', 'icon'] },
  { id: 'marketing', title: 'Marketing', keys: ['cta', 'npm-copy-button', 'social-proof', 'terminal-demo', 'video-embed', 'announcement-bar'] },
  { id: 'patterns', title: 'Patterns', keys: ['form-field', 'search-input', 'password-input', 'stat-card', 'empty-state', 'media-slot', 'contact-form', 'newsletter-form'] },
  { id: 'page', title: 'Page parts', keys: ['header', 'footer', 'logo', 'hero', 'page-header', 'breadcrumbs', 'consent-banner'] },
  {
    id: 'sections',
    title: 'Sections',
    keys: ['band', 'page-hero', 'section', 'cta-band', 'steps', 'testimonials', 'faq', 'hours', 'feature-grid', 'feature-split', 'stats-band', 'pricing', 'logo-cloud', 'contact-section', 'timeline', 'team'],
  },
];

/** How many components the page shows. */
export const showcaseCount = showcaseGroups.reduce((n, group) => n + group.keys.length, 0);
