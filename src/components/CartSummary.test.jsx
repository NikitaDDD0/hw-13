import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CartSummary from './CartSummary';

describe('CartSummary (Component-тести)', () => {
  it('показує платну доставку (80 ₴) при сумі менше 1000 ₴', () => {
    render(<CartSummary subtotal={999} />);

    const delivery = screen.getByText('80 ₴');

    expect(delivery).toBeInTheDocument();
  });

  it('показує безкоштовну доставку при сумі від 1000 ₴', () => {
    render(<CartSummary subtotal={1000} />);

    const delivery = screen.getByText('Безкоштовно');

    expect(delivery).toBeInTheDocument();
  });

  it('застосовує валідний промокод SAVE10 і перераховує суму', async () => {
    const user = userEvent.setup();

    render(<CartSummary subtotal={1500} />);

    const input = screen.getByRole('textbox', { name: 'Промокод' });
    const applyButton = screen.getByRole('button', { name: 'Застосувати' });

    await user.type(input, 'SAVE10');
    await user.click(applyButton);

    const total = screen.getByText('1350 ₴');

    expect(total).toBeInTheDocument();
  });

  it('показує помилку при введенні невідомого промокоду', async () => {
    const user = userEvent.setup();

    render(<CartSummary subtotal={720} />);

    const input = screen.getByRole('textbox', { name: 'Промокод' });
    const applyButton = screen.getByRole('button', { name: 'Застосувати' });

    await user.type(input, 'TEST123');
    await user.click(applyButton);

    const error = screen.getByRole('alert');

    expect(error).toHaveTextContent('Невідомий промокод');
  });
});
