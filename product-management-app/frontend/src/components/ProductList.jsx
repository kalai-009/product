import React from 'react';
import ProductItem from './ProductItem.jsx';

export default function ProductList({ items, onUpdate, onDelete }) {
  if (!items.length) {
    return <div className="text-gray-600">No products found.</div>;
  }
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {items.map(p => (
        <ProductItem key={p.id} item={p} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </div>
  );
}