# NimbusSense Blueprint

Hyperlocal IoT weather intelligence program covering a 6&nbsp;km radius with rugged sensor mesh, streaming data backbone, and ML-driven micro-forecasting. This Next.js site documents the full implementation plan across hardware, firmware, data, and operations.

## Quickstart

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the blueprint.

## Build & Deploy

```bash
npm run lint
npm run build
```

Deploy-ready output is generated in `.next/`.

## Stack

- Next.js 14 App Router, React 18, TypeScript
- Tailwind CSS design system with custom theme
- Framer Motion reveal animations

## Structure

```
app/
  page.tsx        # Landing page with execution plan
  layout.tsx      # Global fonts and metadata
components/
  Section.tsx     # Animated content wrapper
data/
  plan.ts         # Blueprint data model
```

## License

MIT
