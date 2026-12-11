import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';

export const routes: Routes = [
  {
    path: ':lang',
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () =>
          import('@features/catalog/pages/home/home.component').then(
            (m) => m.HomeComponent
          ),
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('@features/cart/pages/cart/cart.component').then(
            (m) => m.CartComponent
          ),
      },
      {
        path: 'auth',
        loadComponent: () =>
          import('@features/auth/pages/auth-page/auth-page.component').then(
            (m) => m.AuthPageComponent
          ),
      },
      {
        path: 'product-detail/:id',
        loadComponent: () =>
          import(
            '@features/product/pages/product-detail/product-detail.component'
          ).then((m) => m.ProductDetailComponent),
      },
      {
        path: 'profile',
        canActivate: [authGuard],
        loadComponent: () =>
          import('@features/profile/pages/profile/profile.component').then(
            (m) => m.ProfileComponent
          ),
      },
      {
        path: 'favorites',
        loadComponent: () =>
          import(
            '@features/favorites/pages/favorites/favorites.component'
          ).then((m) => m.FavoritesComponent),
      },
      {
        path: 'surprise-toys',
        loadComponent: () =>
          import(
            '@features/showcase/pages/surprise-toys/surprise-toys.component'
          ).then((m) => m.SurpriseToysComponent),
      },
      {
        path: 'final-presentation',
        loadComponent: () =>
          import(
            '@features/showcase/pages/final-presentation/final-presentation.component'
          ).then((m) => m.FinalPresentationComponent),
      },
      {
        path: 'compare',
        loadComponent: () =>
          import('@features/compare/pages/compare/compare.component').then(
            (m) => m.CompareComponent
          ),
      },
      {
        path: 'placing-order',
        loadComponent: () =>
          import(
            '@features/checkout/pages/placing-order/placing-order.component'
          ).then((m) => m.PlacingOrderComponent),
      },
      {
        path: 'help',
        loadComponent: () =>
          import('@features/help/pages/help-chat/help-chat.component').then(
            (m) => m.HelpChatComponent
          ),
      },
    ],
  },
  { path: '', redirectTo: '/ka/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/ka/home' },
];