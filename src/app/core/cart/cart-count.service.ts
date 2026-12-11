import { Injectable } from '@angular/core';
import { Store } from '@ngxs/store';
import {
  CartState,
  IncrementCartCount,
  SetCartCount,
  SyncCartFromPayload,
} from '../state/cart/cart.state';

@Injectable({ providedIn: 'root' })
export class CartCountService {
  constructor(private readonly store: Store) {}

  get count$() {
    return this.store.select(CartState.getCount);
  }

  setCount(count: number): void {
    this.store.dispatch(new SetCartCount(count));
  }

  increment(by = 1): void {
    this.store.dispatch(new IncrementCartCount(by));
  }

  syncFromPayload(payload: unknown): void {
    this.store.dispatch(new SyncCartFromPayload(payload));
  }
}

/** @deprecated Use CartCountService */
export { CartCountService as CartStateService };
export { normalizeCartItems, calculateCartCount } from './cart-normalizers';