# OTL Plus Web v4

## Getting Started

### Installation

Use Node.js 26 LTS and the pnpm version in `package.json`.
Run the following commands from the repository root.

```bash
npm install --global "$(node --print 'require("./package.json").packageManager')"
pnpm install --frozen-lockfile
```

`pnpm typecheck` uses the TypeScript 7 compiler. The `typescript` alias provides
the TypeScript 6 API required by typescript-eslint.

### Development

Copy file .env.example to .env and set your environment variables:

```bash
cp .env.example .env
```

Start the development server with HMR:

```bash
pnpm run dev
```

Your application will be available at `http://localhost:5173`.

### File Structure

This project follows a feature-based organization within the `app` directory.

- **`app/`**: Contains the core application code.
    - **`api/`**: Handles API requests and data fetching logic by Zod library. Each subdirectory corresponds to a
      specific API endpoint.
    - **`common/`**: Contains reusable components, interfaces, primitives, and utility functions used across the
      application.
        - `components/`: Reusable UI components (e.g., Button, Modal).
        - `enum/`: Enum definitions.
        - `interface/`: TypeScript interfaces.
        - `primitives/`: Basic building blocks for UI components.
        - `schemas/`: Zod schemas for data validation. Frequently used types are defined here.
    - **`features/`**: Contains code for specific application features (e.g., account, dictionary). Each feature has its
      own folder with its name and follows the structure below:
        - `components/`: Components that are specific to this feature.
        - `sections/`: Larger UI blocks that compose a feature's page. A complex section is organized into its own
          folder (e.g., `AccountInfoSection/`) with an `index.tsx` as its entry point. Smaller components(SubSection)
          that make up the section are placed within the same folder as `{subsection-name}.tsx`.
    - **`i18n/`**: Internationalization and localization files.
    - **`libs/`**: Third-party library configurations (e.g., axios, i18n).
    - **`routes/`**: Defines the application's routes. This project uses file-based routing. File in this directory
      corresponds to a route in the application.
    - **`styles/`**: Global styles and theme definitions.
    - **`utils/`**: Utility functions.
- **`public/`**: Static assets like images and icons.

## Building for Production

Create a production build:

```bash
pnpm run build
```
