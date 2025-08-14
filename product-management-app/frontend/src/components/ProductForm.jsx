import React, { useState } from 'react';

export default function ProductForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    await onSubmit({ name: name.trim(), description });
    setName('');
    setDescription('');
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-4 space-y-3">
      <h2 className="font-semibold text-lg">Add Product</h2>
      <input
        className="w-full border rounded p-2"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <textarea
        className="w-full border rounded p-2"
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        rows={3}
      />
      <button type="submit" className="w-full rounded-2xl bg-black text-white py-2">
        Add
      </button>
    </form>
  );
}