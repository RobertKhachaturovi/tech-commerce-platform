# Online-Shop — Angular 19 Architecture

## Layers

```
src/app/
├── app.component.*          # Shell: header, footer, router-outlet
├── app.config.ts            # Global providers (router, HTTP, NGXS, i18n)
├── app.routes.ts            # Locale-prefixed lazy routes
├── core/                    # Singleton services, guards, API, state
├── shared/                  # Reusable layout UI
└── features/                # Domain features (pages + feature components)
```

### `core/`

| Area | Responsibility |
|------|----------------|
| `api/` | HTTP access by domain (`AuthApiService`, `ProductsApiService`, `CartApiService`, `AuxiliaryApiService`, `ApiBaseService`) |
| `auth/` | Client session signal (`AuthSessionService`) |
| `cart/` | Cart normalizers, NGXS-backed `CartCountService`, local `CartLocalService` |
| `guards/` | Route guards (`authGuard`) |
| `routing/` | `LanguageRoutingService` (`/:lang/...` link builder) |
| `services/` | `ToolsService` facade (legacy entry point delegating to API services) |
| `state/` | NGXS feature states (cart, auth, user, language, favorites, compare, products) |

### `shared/layout/`

- `header/`, `footer/` — application chrome

### `features/`

| Feature | Contents |
|---------|----------|
| `catalog/` | `home` page, `side-drawer`, `currency-exchange` |
| `cart/` | Cart page, receipt modal |
| `auth/` | Auth page, modal, sign-in, sign-up |
| `product/` | Product detail |
| `profile/` | Profile + settings modal |
| `favorites/` | Favorites page |
| `compare/` | Compare page |
| `checkout/` | Placing order, payment modal |
| `help/` | Help chat (lazy) |
| `receipts/` | Receipt search dialog |
| `showcase/` | Surprise toys, final presentation, gift dialog |

## Path aliases

- `@core/*` → `src/app/core/*`
- `@shared/*` → `src/app/shared/*`
- `@features/*` → `src/app/features/*`

## State strategy

- **NGXS** is the source of truth for cart count/items persistence (`cartCountSnapshot` in `localStorage`).
- **`CartCountService`** dispatches NGXS cart actions; components keep using `CartStateService` alias.
- **Auth token/email** remain in `sessionStorage` via `AuthState` actions (unchanged behavior).
- **`AuthSessionService`** exposes `authState$` for UI that previously used `ToolsService.authState$`.

## Routing

All feature routes are lazy-loaded under `/:lang/*` with the same paths as before (`home`, `cart`, `auth`, etc.).