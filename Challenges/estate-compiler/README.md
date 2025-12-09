# Estate-Compiler 🏢

A React 19 real estate application with an integrated custom compiler for optimized form handling and async actions.

## Overview

**Estate-Compiler** is an enhanced version of the original Estate app that integrates a custom React 19 compiler directly into the Vite build pipeline. It maintains all React 19 features while adding build-time optimizations and compiler-aware transformations.

### Key Features

✨ **React 19 Enabled**
- `useActionState` for form state management
- `useFormStatus` for real-time submission feedback
- Modern form actions binding

🔨 **Integrated Compiler**
- Custom React 19 compiler plugin in Vite
- Automatic useActionState detection and optimization
- Form action analysis and marking
- Build-time configuration reporting

⚡ **Performance Optimized**
- Enhanced Terser minification
- Console.log removal in production
- Explicit dependency pre-bundling
- Optimized bundle sizes

## What's Different from the Original Estate App?

See [DIFFERENCES.md](../DIFFERENCES.md) for a comprehensive comparison including:
- Architecture differences
- Vite configuration enhancements
- Build process improvements
- Performance metrics
- Migration guide

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
cd estate-compiler
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
# or
npm run compile
```

## React 19 Features

- **useActionState**: Form state management with automatic error handling
- **Form Actions**: Direct async function binding to form elements
- **useFormStatus**: Real-time submission state feedback

## Custom Compiler Plugin

The integrated React 19 compiler in `vite.config.js`:
- Detects useActionState usage
- Marks useFormStatus implementations
- Identifies form actions
- Adds compiler optimization comments
- Provides build-time configuration reporting

## Available Scripts

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run compile    # Explicit compilation
npm run preview    # Preview build
npm run lint       # ESLint check
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)  
- Safari (latest)

## Resources

- [React 19 Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [DIFFERENCES.md](../DIFFERENCES.md) - Comprehensive comparison with original Estate app

---

**Estate-Compiler v1.0.0** - React 19 with integrated compiler  
See original `estate` folder for standard implementation without compiler.
