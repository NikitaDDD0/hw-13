import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProductCard from './ProductCard';

const inStockProduct = {
  id: '1',
  title: 'Бездротова миша',
  category: 'Периферія',
  price: 720,
  inStock: true,
};

describe('ProductCard (Component-тести)', () => {
  it('відображає назву, категорію та ціну товару', () => {
    render(<ProductCard product={inStockProduct} onAdd={vi.fn()} />);

    const title = screen.getByRole('heading', { name: inStockProduct.title });
    const category = screen.getByText(inStockProduct.category);
    const price = screen.getByText('720 ₴');

    expect(title).toBeInTheDocument();
    expect(category).toBeInTheDocument();
    expect(price).toBeInTheDocument();
  });

  it('блокує кнопку, якщо товару немає в наявності', () => {
    const soldOutProduct = { ...inStockProduct, inStock: false };

    render(<ProductCard product={soldOutProduct} onAdd={vi.fn()} />);

    const button = screen.getByRole('button', { name: 'Немає в наявності' });

    expect(button).toBeDisabled();
  });
});
