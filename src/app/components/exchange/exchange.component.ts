import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-exchange',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule, MatIconModule],
  templateUrl: './exchange.component.html',
  styleUrls: ['./exchange.component.scss'],
})
export class CurrencyExchangeComponent {
  amount: number | null = null;
  fromCurrency = 'GEL';
  toCurrency = 'USD';
  convertedAmount: number | null = null;

  private inputCleared = false;

  readonly exchangeRates: Record<string, number> = {
    GEL: 1,
    USD: 0.37,
    EUR: 0.34,
  };

  readonly currencies: string[] = ['GEL', 'USD', 'EUR'];

  constructor(private dialogRef: MatDialogRef<CurrencyExchangeComponent>) {}

  close(): void {
    this.dialogRef.close();
  }

  onInputFocus(): void {
    if (!this.inputCleared) {
      this.amount = null;
      this.inputCleared = true;
    }
  }

  swapCurrencies(): void {
    const previousFrom = this.fromCurrency;
    this.fromCurrency = this.toCurrency;
    this.toCurrency = previousFrom;
    this.convertCurrency();
  }

  convertCurrency(): void {
    if (this.amount == null || this.amount <= 0) {
      this.convertedAmount = null;
      return;
    }

    const fromRate = this.exchangeRates[this.fromCurrency];
    const toRate = this.exchangeRates[this.toCurrency];

    if (!fromRate || !toRate) {
      this.convertedAmount = null;
      return;
    }

    const amountInGEL = this.amount / fromRate;
    this.convertedAmount = +(amountInGEL * toRate).toFixed(2);
  }
}