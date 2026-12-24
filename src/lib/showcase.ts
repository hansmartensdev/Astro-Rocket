/**
 * The groups on the /components page, in page order, with the registry keys
 * shown in each: all 84 components in component-registry.json. The page
 * reads this list. The sections are shown full width, without a Specimen.
 */
export const showcaseGroups = [
  { id: 'form', title: 'Form', keys: ['button', 'button-group', 'input', 'input-group', 'textarea', 'select', 'combobox', 'checkbox', 'checkbox-group', 'radio', 'switch', 'toggle', 'toggle-group', 'slider', 'label'] },
  { id: 'data-display', title: 'Data display', keys: ['card', 'badge', 'avatar', 'avatar-group', 'table', 'pagination', 'progress', 'skeleton', 'carousel', 'google-map'] },
  { id: 'feedback', title: 'Feedback', keys: ['alert', 'toast', 'tooltip', 'spinner'] },
  { id: 'overlay', title: 'Overlay', keys: ['dialog', 'alert-dialog', 'sheet', 'dropdown', 'popover', 'hover-card', 'tabs', 'vertical-tabs', 'accordion'] },
  { id: 'navigation', title: 'Navigation', keys: ['navigation-menu', 'theme-toggle'] },
  { id: 'content', title: 'Content and layout', keys: ['code-block', 'kbd', 'separator', 'scroll-area', 'aspect-ratio', 'prose', 'icon'] },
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

/**
 * A component's anchor on the page: its key, except where that key is already
 * an id on every page (the header's sun and moon button is #theme-toggle).
 */
export const cmpAnchor = (key: string) => (key === 'theme-toggle' ? 'theme-toggle-component' : key);
