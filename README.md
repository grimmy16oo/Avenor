# AVENOR

AVENOR is a React Native starter for Bangladeshi small businesses. It uses Expo, TypeScript, Expo Router, NativeWind v4, Lucide icons, React Hook Form, Zod, and Expo Font. All displayed finance data is mock data; no backend is connected.

## Start

```bash
npm install
npm run start
```

Use the Expo terminal shortcuts for Android, iOS, or web. To start directly on web, run `npm run web`.

## Checks

```bash
npm run typecheck
npm run diagnostics
npx expo export --platform web
```

## Structure

- `app/` — Expo Router layout and the Home, Sales, Expenses, Inventory, and Profile tabs
- `src/components/ui/` — reusable screen, card, text, button, and metric components
- `src/hooks/` — form hooks and validation
- `src/services/` — mock finance data and currency formatting
- `src/theme/` — AVENOR color and typography tokens
- `src/types/` — finance types
- `src/assets/` — app asset exports

Space Grotesk is used for headings and Inter for body text. The home screen includes a small Zod-validated demo sale form.
