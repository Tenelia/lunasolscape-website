# Accessibility Documentation

## Overview

LunaSolscape is built with accessibility-first principles, meeting WCAG 2.1 Level AA standards for color contrast and semantic HTML.

## WCAG 2.1 AA Requirements

- **Normal Text**: 4.5:1 contrast ratio minimum
- **Large Text (24px+ or bold 19px+)**: 3:1 contrast ratio minimum
- **UI Components**: 3:1 contrast ratio minimum

## Color Palettes

### Light Mode (Sunrise Theme)

| Element | Color | Background | Ratio |
|---------|-------|------------|-------|
| Body text | gray-900 | white | 21:1 ✅ |
| Accent text | orange-700 | white | 4.5:1 ✅ |
| Meta text | gray-500 | white | 4.6:1 ✅ |
| Card background | white | - | - |

### Dark Mode (Moonrise Theme)

| Element | Color | Background | Ratio |
|---------|-------|------------|-------|
| Body text | white | gray-800 | 12.6:1 ✅ |
| Accent text | purple-400 | gray-800 | 4.5:1 ✅ |
| Meta text | gray-400 | gray-800 | 4.5:1 ✅ |
| Card background | gray-800 | - | - |

## Implementation Pattern

Components use theme-aware helper functions to ensure consistent contrast:

```tsx
const getAccentColor = () => {
  return isDark ? 'text-purple-400' : 'text-orange-700'
}

const getCardBackground = () => {
  return isDark ? 'bg-gray-800' : 'bg-white'
}

const getMetaColor = () => {
  return isDark ? 'text-gray-400' : 'text-gray-500'
}
```

## Validation Commands

```bash
# Validate color palette definitions
npm run validate:colors

# Run accessibility E2E tests (Playwright + axe-core)
npm run test:accessibility
```

## Accessibility Testing Checklist

- [x] All text meets WCAG AA contrast ratios (4.5:1)
- [x] Interactive elements meet contrast requirements
- [x] Theme toggle works correctly
- [x] Both light and dark modes pass audits
- [x] Card backgrounds explicitly set (not transparent)
- [x] Focus states are visible
- [ ] Screen reader testing
- [ ] Keyboard navigation testing
- [ ] Color blindness simulation testing

## Known Patterns

### Solid Backgrounds Required

Semi-transparent backgrounds (e.g., `bg-purple-900/50`) can cause contrast failures. Always use solid background colors:

```tsx
// ❌ Avoid
<span className="bg-purple-900/50 text-purple-300">

// ✅ Prefer
<span className={getCategoryBadgeStyle()}>
// Returns: 'bg-purple-800 text-purple-200' (dark) or 'bg-orange-100 text-orange-700' (light)
```

### Theme-Aware Components

All components that display text or interactive elements must:

1. Accept or access `isDark` from ThemeProvider
2. Use helper functions for colors
3. Explicitly set background colors on cards/containers

## Testing Tools

- **axe-core**: Automated accessibility audits via Playwright
- **Lighthouse**: Chrome DevTools accessibility audit
- **Wave**: Browser extension for manual testing
- **Color contrast analyzers**: WebAIM, Coolors
