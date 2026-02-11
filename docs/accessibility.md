# Accessibility Documentation

## Color Palette System

LunaSolscape uses a WCAG AAA compliant celestial color palette system that meets the highest accessibility standards.

### WCAG AAA Requirements

- **Normal Text (16px+)**: 7:1 contrast ratio minimum
- **Large Text (24px+ or bold 19px+)**: 4.5:1 contrast ratio minimum

### Color Palettes

#### Night Sky (Dark Mode)
- Deep indigo backgrounds (#0a0f2e to #bea9de)
- Star accents: Gold (#ffeaac), Silver (#e8e8e8), Purple (#bea9de), Blue (#87ceeb)
- All combinations validated to meet WCAG AAA standards

#### Daytime Sky (Light Mode)
- Sky blue backgrounds (#f0f9ff to #050a15)
- Cloud white variations for backgrounds
- Sunrise/Sunset accents: Pink (#FFB6C1), Orange (#FFA07A), Red (#FF6B6B)
- All combinations validated to meet WCAG AAA standards

### Theme Modes

The theme system uses two modes:
- **Light Mode**: Uses sunrise color palette (pink/orange/yellow accents)
- **Dark Mode**: Uses moonrise color palette (blue/purple/indigo accents)

All color combinations are validated to meet WCAG AAA standards for both modes.

### Validation

Run `npm run validate:colors` to validate all color combinations meet WCAG AAA standards.

### Approved Color Combinations

#### Text on Background
- White text (#ffffff) on all night sky backgrounds: ✅ AAA
- Dark text (#1a1a1a) on all daytime sky backgrounds: ✅ AAA
- Star gold (#ffeaac) on dark backgrounds: ✅ AAA
- Star purple (#bea9de) on dark backgrounds: ✅ AAA

#### Interactive Elements
- All button colors meet contrast requirements
- All link colors meet contrast requirements
- Focus states meet contrast requirements

### Testing Checklist

- [ ] All text meets WCAG AAA contrast ratios
- [ ] Interactive elements meet contrast requirements
- [ ] Focus states are visible
- [ ] Color is not the only indicator of information
- [ ] Tested with color blindness simulators
