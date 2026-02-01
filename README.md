# Expo Auth Template

This project is a reusable **Expo / React Native application foundation** that provides a minimal, production-aligned authentication setup. It is intended to be used as a starting point for mobile applications that require authenticated and unauthenticated navigation flows.

The template focuses on **architecture and infrastructure**, not feature implementation.

---

## Routing Architecture

The application uses **Expo Router** with route groups to explicitly separate authenticated and unauthenticated areas of the app. Authentication is enforced at the navigation boundary rather than within individual screens.

---

## Route Groups

```text
app/
├── (auth)/
│   └── login.tsx
├── (app)/
│   ├── _layout.tsx
│   └── index.tsx
└── _layout.tsx
