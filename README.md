# Digital Product Passport - React + Vite + Ant Design

A modern React application built with Vite and Ant Design for managing digital product passports with QR code functionality.

## 🚀 Features

- **React 18 + TypeScript** - Modern React development with type safety
- **Vite** - Lightning fast build tool and dev server
- **Ant Design** - Enterprise-ready UI component library
- **Digital Product Passport** - Display product information with QR codes
- **Material Composition Tracking** - Progress visualization for sustainability data
- **Responsive Design** - Mobile-first approach with Ant Design Grid system
- **Inter Font** - Clean, modern typography

## 📁 Project Structure

```
src/
├── App.tsx              # Main application component
├── App.css              # Global styles and Ant Design overrides
├── main.tsx             # Application entry point
└── vite-env.d.ts        # Vite TypeScript declarations

public/
└── assets/
    └── images/          # Product images, QR codes, logos
```

## 🛠️ Development

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   Access the application at `http://localhost:5173`

3. **Build for production:**
   ```bash
   npm run build
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🎨 Design System

### Color Palette

- **Primary:** `#0b2d6e` - Corporate blue for branding and CTAs
- **Secondary:** `#6c757d` - Neutral gray for supporting content
- **Success:** `#198754` - Green for positive feedback
- **Warning:** `#ffc107` - Yellow for cautionary messages

### Typography

- **Font Family:** Inter - Clean, legible sans-serif font
- **Weights:** 100-900 available for various text hierarchies

## 📱 Components

### Digital Product Passport

Main component displaying:
- Product SKU, name, and description
- QR code for mobile scanning
- Download functionality
- Export to JSON capability

### Material Composition Card

Shows:
- Material breakdown with percentages
- Circular progress indicator (70% completion)
- Sustainability tracking visualization

## 🔧 Customization

### Adding New Product Data

Update the `productData` array in `App.tsx`:

```tsx
const productData = [
  { label: 'SKU', value: 'YOUR-SKU' },
  { label: 'Product Name', value: 'YOUR-PRODUCT-NAME' },
  { label: 'Product Description', value: 'YOUR-DESCRIPTION' },
];
```

### Styling

- **Global styles:** Edit `src/App.css`
- **Color variables:** Modify CSS custom properties in `:root`
- **Ant Design theme:** Configure in `vite.config.ts` or main.tsx

### Assets

Place your assets in `public/assets/images/`:
- `inriver_logo_black.svg` - Company logo
- `qr-code.png` - Product QR code
- Any additional product images

## 📊 Progress Indicator

The circular progress component shows completion percentage for material composition or sustainability metrics. Customize by updating:

```tsx
<Progress
  type="circle"
  percent={YOUR_PERCENTAGE}
  strokeColor="#0b2d6e"
/>
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

**Built with ❤️ using React, Vite, and Ant Design**
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
