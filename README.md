# Automation Demo

A React + TypeScript demo project showcasing E2E testing with Cucumber.js and Selenium WebDriver.

## Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 19, TypeScript, Vite |
| **Styling** | Tailwind CSS v4, Shadcn UI |
| **Forms** | React Hook Form, Zod validation |
| **E2E Testing** | Cucumber.js, Selenium WebDriver, Chai |

## Features

- User registration form with validation
- Email, name, age fields with Zod schema validation
- Terms & conditions checkbox
- Reset button functionality
- Toast notifications (Sonner)

## Getting Started

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Build for production
yarn build
```

## E2E Testing

### Prerequisites

- Chrome browser installed
- Development server running (`yarn dev`)

### Run Tests

```bash
# All tests (parallel - 4 workers)
yarn test:e2e

# Smoke tests only
yarn test:e2e:smoke

# With visible browser (sequential)
yarn test:e2e:headed

# Generate HTML report
yarn test:e2e:report
```

### Test Structure

```
test/
├── features/                    # Gherkin feature files
│   ├── user-form.feature        # Core form tests
│   └── user-form-extended.feature  # Extended tests
├── step-definitions/            # Step implementations
│   ├── user-form.steps.ts
│   └── user-form-extended.steps.ts
├── support/                     # Test infrastructure
│   ├── world.ts                 # WebDriver setup
│   └── hooks.ts                 # Before/After hooks
├── pages/                       # Page Object Model
│   └── user-form.page.ts
└── reports/                     # Generated reports
```

### Test Coverage

| Tag | Scenarios | Description |
|-----|-----------|-------------|
| @smoke | 2 | Critical path tests |
| @email | 9 | Email validation |
| @terms | 3 | Checkbox validation |
| @reset | 3 | Reset functionality |
| @validation | 3 | Form validation |
| @negative | 1 | Error scenarios |
| @ui | 2 | UI verification |

### Performance

| Mode | Time | Workers |
|------|------|---------|
| Sequential | ~2m 30s | 1 |
| Parallel | ~43s | 4 |

## Project Structure

```
src/
├── components/
│   ├── ui/                      # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── checkbox.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── sonner.tsx
│   └── user-form.tsx            # Main form component
├── lib/
│   └── utils.ts                 # Utility functions
├── App.tsx
├── main.tsx
└── index.css                    # Tailwind styles
```

## Scripts

| Command | Description |
|---------|-------------|
| `yarn dev` | Start dev server |
| `yarn build` | Build for production |
| `yarn lint` | Run ESLint |
| `yarn test:e2e` | Run E2E tests (parallel) |
| `yarn test:e2e:headed` | Run tests with visible browser |
| `yarn test:e2e:smoke` | Run smoke tests only |
| `yarn test:e2e:report` | Generate HTML report |

## License

MIT
