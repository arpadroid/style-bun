# README - **_`@arpadroid/style-bun`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D20.19.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.0.0-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/style-bun) | 📝 [Changelog](docs/CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/style-bun/issues) | 🤝 [Contributing](#contributing)

> `@arpadroid/style-bun` is a Node.js stylesheet bundler for multi-theme CSS and SCSS applications. It merges modular styles into one stylesheet per theme, with optional minification and file watching.

<details class="toc">
<summary><strong>📑 Table Of Contents</strong></summary>

- [Features](#-features)
- [Quick Start](#quick-start)
- [How it Works](#how-it-works)
- [Theme Toggling](#theme-toggling)
- [Development Setup](#development-setup)
- [API Reference](#api-reference)
- [Package Surface](#-package-surface)
- [Error Handling](#error-handling)
- [Dependencies](#dependencies)
- [Contributing](#contributing)
- [Release Notes](#-release-notes)
- [License](#-license)

</details>

<br/>

## ✨ Features

- 🎨 **Multi-Theme Support** - Bundle multiple themes simultaneously (light/dark, mobile/desktop) with easy toggling for optimal performance.
- 🔧 **Great DX** - Enhances developer experience, reduces cognitive load, improves maintainability and streamlines development,
- 📁 **Modular Architecture** - Import stylesheets from anywhere in your project with loose coupling and separation of concerns.
- ⚡ **Lightning Fast Performance** - Built with LightningCSS for optimal speed and reduced browser load.
- 🪶 **Ultra-Lightweight & Zero Config** - Minimal dependencies and works out-of-the-box with sensible defaults.
- 📦 **CSS & SCSS Support** - CSS works out-of-the-box. Optional SCSS support with automatic compilation and minification for production-ready outputs.
- 🌍 **Framework Agnostic** - Works seamlessly with any web application without framework dependencies.

<br/>

<div id="quick-start"></div>

## 🚀 Quick Start

### Installation

```bash
npm install --save-dev @arpadroid/style-bun
# Optional for SCSS support
npm install --save-dev sass
```

Node.js 20.19 or newer and npm 10 or newer are required.

### Basic Usage

Create a Node.js ESM build script, for example `build-styles.js`:

```javascript
import { ThemesBundler } from '@arpadroid/style-bun';
import path from 'node:path';

const cwd = process.cwd();
const themesPath = path.join(cwd, 'themes');
const bundler = new ThemesBundler({
    themes: [{ path: path.join(themesPath, 'default') }, { path: path.join(themesPath, 'dark') }],
    patterns: [path.join(cwd, 'components'), path.join(cwd, 'pages')],
    commonThemePath: path.join(themesPath, 'common'),
    minify: process.argv.includes('--production')
});

await bundler.initialize(process.argv.includes('--watch'));
```

Run it with `node build-styles.js`, add `--production` to create minified files, or add `--watch` to rebuild after changes.

### Subpath Import

The focused class subpath is also public:

```javascript
import ThemesBundler from '@arpadroid/style-bun/themesBundler';
```

The package also exports `@arpadroid/style-bun/arpadroid.config` for `@arpadroid/module` build integration.

### Configuration

See the [API Reference](#api-reference) for the supported `ThemesBundler` and theme configuration.

### 🗂️ Using `themesPath` ✅

You can optionally provide a `themesPath` to point the bundler at a directory containing multiple theme folders. The bundler will scan the directory and load any subdirectories that contain a `[themeName].config.js` file (e.g. `src/themes/default/default.config.js`). This is useful when you keep all themes in a single directory and want them discovered automatically.

Example:

```javascript
import path from 'path';
const cwd = process.cwd();
const bundler = new ThemesBundler({
    themesPath: path.join(cwd, 'themes'),
    patterns: [path.join(cwd, 'components', '**', '*')],
    exportPath: path.join(cwd, 'dist', 'themes')
});
```

<br/>

<div id="how-it-works"></div>

## 📐 How it Works

> **💡** Each theme produces a **single optimized CSS file** by merging stylesheets from two sources.

### 🎯 The Two-Source Approach

Style Bun collects and merges stylesheets from two locations to create one unified CSS file per theme:

- **1. Theme Directory Files (via `includes` array)**

    Define explicit files in your theme's config to control **compilation order** and create the foundation:

    **Example: `themes/dark/dark.config.js`**

    ```javascript
    export default {
        includes: [
            'vars/colors', // ← Compiled FIRST
            'vars/typography', // ← Then this
            'components/buttons' // ← Then this
        ]
    };
    ```

    **Result:** Variables load before components that use them. No CSS import HTTP requests! 🚀

- **2. Pattern-Matched Files (via `patterns` array)**
  Automatically discover component-specific theme files across your project:

    **File Structure:**

    ```
    components/
    ├── 🧩 button/
    │   ├── button.js
    │   ├── button.default.css  ← Found by pattern matching!
    │   └── button.dark.css     ← Found by pattern matching!
    └── 🧩 card/
        ├── card.js
        ├── card.default.css    ← Found by pattern matching!
        └── card.dark.css       ← Found by pattern matching!
    ```

    **Bundler Config:**

    ```javascript
    const bundler = new ThemesBundler({
        themes: [{ path: './themes/default' }, { path: './themes/dark' }],
        patterns: ['./components'] // ← Scans for *.default.css and *.dark.css
    });
    ```

### 🔄 The Merge Process

```
┌─────────────────────────────────────────┐
│  DARK THEME BUNDLING                    │
├─────────────────────────────────────────┤
│                                         │
│  📁 Theme Directory (includes):         │
│    ✓ vars/colors.css                    │
│    ✓ vars/typography.css                │
│    ✓ components/buttons.css             │
│                                         │
│  ➕ MERGED WITH                         │
│                                         │
│  🔍 Pattern-Matched Files:              │
│    ✓ components/button/button.dark.css  │
│    ✓ components/card/card.dark.css      │
│    ✓ pages/home/home.dark.css           │
│                                         │
│  ⬇                                      │
│                                         │
│  📦 Single Output File:                 │
│    → themes/dark/dark.bundled.css       │
│                                         │
└─────────────────────────────────────────┘
```

### ✨ Why This Matters

- **⚡ Zero HTTP Requests** - No `@import` statements means faster page loads
- **🎯 Controlled Order** - Use `includes` to ensure variables/mixins load first
- **🧩 Component Isolation** - Styles live next to components, not in theme folders
- **🔗 Loose Coupling** - Themes unaware of project structure, patterns handle discovery
- **📦 Single File Output** - Each theme = one CSS file = optimal performance

### 🏭 Production vs Development Output

Style Bun creates different output files depending on your build mode:

- #### **Development Mode** (`minify: false`)

    ```javascript
    const bundler = new ThemesBundler({
        themes: [{ path: './themes/dark' }],
        minify: false // or omit (defaults to false)
    });
    ```

    **Output:**

    ```
    ✅ themes/dark/dark.bundled.css  ← Unminified, readable, with source formatting
    ```

- #### **Production Mode** (`minify: true`)

    ```javascript
    const bundler = new ThemesBundler({
        themes: [{ path: './themes/dark' }],
        minify: true // Enable minification
    });
    ```

    **Output:**

    ```
    ✅ themes/dark/dark.bundled.css  ← Unminified (for debugging)
    ✅ themes/dark/dark.min.css      ← Minified (use this in production!)
    ```

    > **📦 Production Tip:** Always use the `.min.css` file in production for optimal performance and smaller bundle sizes.

<br/>

**HTML Example:**

```html
<!-- Development -->
<link rel="stylesheet" href="themes/dark/dark.bundled.css" />

<!-- Production -->
<link rel="stylesheet" href="themes/dark/dark.min.css" />
```

<br/>

<div id="theme-toggling"></div>

## 🎨 Theme Toggling

- ### 🔘 Interactive Theme Switching

    Toggle between light and dark themes by enabling/disabling stylesheets with JavaScript:

    ```html
    <link id="dark-theme" disabled rel="stylesheet" href="themes/dark/dark.bundled.css" />
    ```

    Simply toggle the `disabled` attribute to switch themes on and off:

    ```javascript
    // Toggle dark theme
    const darkTheme = document.getElementById('dark-theme');
    darkTheme.disabled = !darkTheme.disabled;
    ```

    Or use a function to switch themes dynamically:

    ```javascript
    function switchTheme(themeName) {
        const links = document.querySelectorAll('link[data-theme]');
        links.forEach(link => {
            link.disabled = link.dataset.theme !== themeName;
        });
    }
    ```

<br/>

- ### 🧑‍💻 Programmatic Theme Loading

    ```javascript
    // Load theme based on user preference
    const theme = localStorage.getItem('theme') || 'default';
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `/themes/${theme}/${theme}.min.css`;
    document.head.appendChild(link);
    ```

<br/>

- ### 📱 Responsive Theme Loading

    Use CSS media queries to automatically load different themes based on screen size:

    ```html
    <link
        id="mobile-theme"
        rel="stylesheet"
        media="screen and (max-width: 700px)"
        href="themes/mobile/mobile.bundled.css"
    />

    <link
        id="desktop-theme"
        rel="stylesheet"
        media="screen and (min-width: 701px)"
        href="themes/desktop/desktop.bundled.css"
    />
    ```

    Resize your browser window to see the difference!

<br/>

<div id="development-setup"></div>

## 🛠️ Development Setup

```bash
git clone https://github.com/arpadroid/style-bun.git
cd style-bun
npm ci
npm run clean
npm run build
npm run check:types
npm run lint
npm test
```

The demo can be run with `npm run demo`. The prepublish gate runs the clean, build, type, lint, and test sequence in the same installed environment.

<div id="api-reference"></div>

## 📖 API Reference

### `ThemesBundler`

- `new ThemesBundler(config)` creates the configured `ThemeBundler` instances.
- `await bundler.promise` waits for all theme configuration files to load.
- `await bundler.initialize(watch = false)` cleans outputs, bundles themes, and optionally starts watchers.
- `await bundler.bundle()` bundles the common theme and every configured theme.
- `bundler.getTheme(name)` returns a configured theme by its directory name.
- `bundler.watch()` starts theme, common-theme, and pattern watchers.
- `await bundler.cleanup()` removes generated theme files and closes watchers.

Important `ThemesBundler` options are `themes`, `themesPath`, `patterns`, `commonThemePath`, `exportPath`, `minify`, and `watchCallback`.

### `ThemeBundler`

The root export includes `ThemeBundler` for direct single-theme use. A theme directory normally contains a `[themeName].config.js` file and an `includes` array of extensionless stylesheet paths. Supported theme options include `path`, `extension` (`css` or `scss`), `includes`, `target`, `minifiedTarget`, `patterns`, `baseTheme`, `commonThemeFile`, `exportPath`, and `verbose`.

## 📦 Package Surface

The package is ESM-only and has no documented initialization side effects. Runtime exports are `@arpadroid/style-bun`, `@arpadroid/style-bun/themesBundler`, and `@arpadroid/style-bun/arpadroid.config`. Generated TypeScript declarations ship for the root and `themesBundler` entry points.

`chokidar`, `glob`, `lightningcss`, and `yargs` are runtime dependencies. `sass` is an optional peer dependency and is only needed when `extension` is `scss`.

<br/>

<div id="error-handling"></div>

## 🚫 Error Handling

### Common Errors

#### SCSS Compilation Errors

If you encounter SCSS compilation errors, ensure the `sass` package is installed:

```bash
npm install sass
```

#### File Not Found

If theme files are not found, enable verbose logging:

```javascript
const bundler = new ThemesBundler({
    themes: [
        {
            path: './themes/dark',
            verbose: true // Enable detailed logging
        }
    ]
});
```

#### Pattern Matching Issues

Ensure pattern-matched files follow the naming convention:

```
✅ button.dark.css       # Correct
❌ button-dark.css       # Wrong
❌ dark.button.css       # Wrong
```

> **💡 Tip:** The sub-extension must match the theme name exactly.

<br/>

<div id="dependencies"></div>

## 📦 Dependencies

### Core Dependencies

- **[LightningCSS](https://lightningcss.dev/)** - Ultra-fast CSS processing and minification
- **[Chokidar](https://github.com/paulmillr/chokidar)** - Cross-platform file watching for live reload
- **[Glob](https://github.com/isaacs/node-glob)** - File pattern matching
- **[Yargs](https://yargs.js.org/)** - Command line argument parsing

### Optional Dependencies

- **[SASS](https://sass-lang.com/)** - SCSS preprocessing and compilation (install separately if needed)

### Development Tooling

`@arpadroid/module` supplies the build, type-check, lint, and Jest commands used by this repository. It is a development-only dependency; consumers receive the compiled package without a runtime dependency on it.

<br/>

<div id="contributing"></div>

## 🤝 Contributing

This project has specific architectural goals. If you'd like to contribute:

1. **[Open an issue](https://github.com/arpadroid/style-bun/issues/new)** describing your proposal
2. Wait for maintainer feedback before coding
3. PRs without prior discussion may be closed

**[Bug reports](https://github.com/arpadroid/style-bun/issues/new)** are always welcome.

## 📝 Release Notes

The 0.0.1 release is the first stable API. There are no migration steps from an earlier major release. See [CHANGELOG](docs/CHANGELOG.md) for release details.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.
