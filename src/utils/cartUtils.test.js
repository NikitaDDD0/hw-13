import { describe, it, expect } from 'vitest';
import {
  calculateSubtotal,
  applyPromoCode,
  calculateDelivery,
  formatPrice,
} from './cartUtils';

describe('cartUtils (Unit-тести)', () => {
  describe('calculateSubtotal', () => {
    it('повертає 0 для порожнього кошика', () => {
      expect(calculateSubtotal([])).toBe(0);
    });

    it('правильно підраховує суму з урахуванням кількості', () => {
      const items = [
        { price: 720, quantity: 2 },
        { price: 320, quantity: 3 },
      ];

      expect(calculateSubtotal(items)).toBe(2400);
    });
  });

  describe('applyPromoCode', () => {
    it.each([
      ['  save10 '],
      ['SAvE10'],
      ['save10'],
      ['  Save10  '],
    ])('застосовує відсотковий промокод SAVE10 незалежно від регістру та пробілів %s', (code) => {
      const result = applyPromoCode(720, code);

      expect(result.discount).toBe(72);
      expect(result.finalTotal).toBe(648);
    });

    it('не дозволяє фінальній сумі стати меншою за 0 для MINUS150', () => {
      const smallOrder = applyPromoCode(100, 'MINUS150');

      expect(smallOrder.finalTotal).toBe(0);
    });

    it('повертає помилку для невідомого промокоду', () => {
      const result = applyPromoCode(720, 'TEST123');

      expect(result.error).toBe('Невідомий промокод');
    });
  });

  describe('calculateDelivery', () => {
    it('повертає 0, якщо кошик порожній', () => {
      expect(calculateDelivery(0)).toBe(0);
    });

    it('нараховує 80 ₴ до порогу 1000 ₴ і робить доставку безкоштовною від 1000 ₴', () => {
      expect(calculateDelivery(999)).toBe(80);
      expect(calculateDelivery(1000)).toBe(0);
    });
  });

  it('форматує число у гривнях', () => {
    expect(formatPrice(720)).toBe('720 ₴');
  });
});
