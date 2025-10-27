# Design Guidelines: PDF-to-Presentation Tool

## Design Approach
**System**: Modern Productivity Design (inspired by Linear, Notion, Figma)
**Rationale**: This is a utility-focused, information-dense productivity tool requiring efficiency and clarity. A clean, functional design system ensures users can focus on their workflow without visual distraction.

**Core Principles**:
- Clarity over decoration
- Progressive disclosure of complexity
- Efficient task completion
- Professional, trustworthy aesthetic

---

## Typography

**Font Families**:
- Primary: Inter (Google Fonts) - UI elements, body text, buttons
- Monospace: JetBrains Mono - file names, technical details

**Type Scale**:
- Hero/Page Titles: text-4xl (36px), font-semibold
- Section Headers: text-2xl (24px), font-semibold
- Card Titles: text-lg (18px), font-medium
- Body Text: text-base (16px), font-normal
- Captions/Labels: text-sm (14px), font-medium
- Fine Print: text-xs (12px), font-normal

**Bilingual Considerations**:
- Ensure adequate line-height (leading-relaxed for body, leading-tight for headings)
- Chinese characters need slightly larger sizes for readability
- Use font-medium or font-semibold for Chinese text in UI elements

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16
- Micro spacing (within components): 2, 4
- Component padding: 4, 6, 8
- Section spacing: 8, 12, 16
- Page margins: 12, 16

**Grid Structure**:
- Main workspace: 3-column layout on desktop (sidebar | main content | properties panel)
- Sidebar: w-64 (256px) fixed width
- Properties panel: w-80 (320px) collapsible
- Main content: flex-1 with max-width constraints

**Responsive Breakpoints**:
- Mobile: Stack vertically, hide panels behind toggles
- Tablet: 2-column (sidebar + main), properties as overlay
- Desktop: Full 3-column layout

---

## Component Library

### Navigation & Structure

**Top Navigation Bar**:
- Fixed height: h-16
- Contains: Logo, file name, language toggle, user menu
- Border bottom for separation
- Sticky positioning

**Sidebar (Left)**:
- Steps indicator showing: Upload → Extract → Edit → Export
- Recent files list
- Settings access
- Collapsible on smaller screens

**Properties Panel (Right)**:
- Context-sensitive controls based on current step
- Slide preview thumbnails during edit phase
- Export settings during final step

### Core Components

**File Upload Area**:
- Large drop zone: min-h-96 with dashed border
- Drag-and-drop active state with subtle background shift
- File icon (use Heroicons: DocumentTextIcon)
- Upload button: Large, primary style
- Supported formats text below

**PDF Viewer**:
- Full-height scrollable container
- Page thumbnails in grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Page numbers overlay on each thumbnail
- Selection checkbox on hover
- Selected state with border highlight

**Extraction Results**:
- Card-based layout for each extracted element
- Card structure:
  - Header: Element type (Heading/Bullet/Image) with icon
  - Content preview with truncation
  - Action buttons: Edit, Delete, Reorder
  - Drag handle for reordering

**Slide Editor**:
- Split view: Template selection (left) | Live preview (right)
- Template cards in grid-cols-2 showing layout variants
- Preview updates in real-time
- Aspect ratio selector: 16:9, 4:3, custom

**Language Toggle**:
- Segmented control style (pill shape)
- Options: 中文 | EN
- Smooth transition between languages
- Position: Top-right of navigation bar

### Forms & Inputs

**Text Inputs**:
- Height: h-10
- Padding: px-4
- Border radius: rounded-lg
- Focus state with ring
- Label above input: text-sm, font-medium, mb-2

**Buttons**:
- Primary: Solid fill, rounded-lg, px-6, h-10
- Secondary: Border only, same dimensions
- Icon buttons: Square, h-10, w-10, rounded-lg
- Large CTA: h-12, px-8, text-lg

**Select Dropdowns**:
- Consistent height with inputs: h-10
- Chevron icon indicator
- Dropdown menu with rounded-xl, shadow-lg

### Data Display

**Progress Indicator**:
- Multi-step progress bar showing 4 stages
- Active step highlighted
- Completed steps with checkmark
- Horizontal layout: space-x-4

**Status Messages**:
- Toast notifications: Fixed top-right
- Success/Error/Info states
- Auto-dismiss after 5s with close button
- Icon + message layout

**Slide Preview Cards**:
- Aspect ratio preserved thumbnail
- Slide number badge
- Title preview below thumbnail
- Actions on hover: Edit, Duplicate, Delete

### Overlays

**Modal Dialogs**:
- Max width: max-w-2xl
- Backdrop with backdrop-blur-sm
- Header: Title + Close button
- Body: Adequate padding (p-6)
- Footer: Action buttons aligned right

**Loading States**:
- Spinner for async operations
- Skeleton screens for content loading
- Progress bar for file processing
- Overlay with semi-transparent background

---

## Animations

**Minimal & Purposeful**:
- Page transitions: Fade in content (duration-200)
- Drag-and-drop: Transform feedback only
- Button interactions: Built-in browser states only
- Modal appearance: Fade + slight scale (duration-300)
- No scroll-based animations
- No decorative motion

---

## Images

**No Hero Image Required**
This is a productivity tool focused on functionality. Use icon-based graphics instead:
- Large upload icon in empty state
- Iconography for step indicators
- Small illustrations for empty states
- PDF page thumbnails (generated from uploaded content)
- Template preview images (generated from layouts)

**Icon Library**: Heroicons (outline style)
- DocumentTextIcon, PresentationChartBarIcon, LanguageIcon
- CheckCircleIcon, ExclamationCircleIcon for states
- Consistent 24px sizing, scalable to 32px for emphasis

---

## Accessibility

**Implementation Standards**:
- All interactive elements: keyboard navigable with visible focus states (ring-2)
- Form inputs: Proper labels and aria-labels for bilingual support
- Color contrast: Text meets WCAG AA minimum (4.5:1)
- Icon buttons: aria-label in both languages
- Screen reader announcements for step progression
- Focus trapping in modals

---

## Special Considerations

**Bilingual Interface**:
- All UI text stored in language object for easy switching
- Right-to-left support not needed (Chinese/English both LTR)
- No text embedded in images
- Dynamic content width to accommodate longer translations
- Language preference persisted in localStorage

**Professional Trust Signals**:
- Clean, uncluttered interface
- Consistent spacing and alignment
- Professional typography hierarchy
- Clear action buttons and CTAs
- Progress indicators for all async operations
- Explicit success/error messaging

**Workflow Optimization**:
- Clear visual indication of current step
- Easy navigation between steps
- Undo/redo capability where applicable
- Keyboard shortcuts for power users
- Auto-save of work in progress