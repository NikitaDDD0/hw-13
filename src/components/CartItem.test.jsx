import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CartItem from './CartItem';

const sampleItem = {
  id: '2',
  title: 'Килимок для миші XL',
  price: 320,
  quantity: 1,
};

describe('CartItem (Component-тести)', () => {
  it('блокує кнопку зменшення кількості, коли quantity === 1', () => {
    render(
      <CartItem item={sampleItem} onQuantityChange={vi.fn()} onRemove={vi.fn()} />
    );

    const minusButton = screen.getByRole('button', {
      name: `Зменшити кількість "${sampleItem.title}"`,
    });

    expect(minusButton).toBeDisabled();
  });

  it('викликає onQuantityChange при кліку на "+" та onRemove при видаленні', async () => {
    const user = userEvent.setup();
    const onQuantityChange = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartItem
        item={sampleItem}
        onQuantityChange={onQuantityChange}
        onRemove={onRemove}
      />
    );

    const plusButton = screen.getByRole('button', {
      name: `Збільшити кількість "${sampleItem.title}"`,
    });

    await user.click(plusButton);

    expect(onQuantityChange).toHaveBeenCalledWith(sampleItem.id, 2);

    const removeButton = screen.getByRole('button', {
      name: `Видалити "${sampleItem.title}"`,
    });

    await user.click(removeButton);

    expect(onRemove).toHaveBeenCalledWith(sampleItem.id);
  });
});
