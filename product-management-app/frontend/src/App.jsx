import React, { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import ProductForm from './components/ProductForm.jsx';
import ProductList from './components/ProductList.jsx';
import SearchBar from './components/SearchBar.jsx';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('created_at');
  const [order, setOrder] = useState('desc');

  async function fetchProducts() {
    try {
      setLoading(true);
      setError('');
      const params = { search, sort, order, page: 1, limit: 100 };
      const { data } = await api.get('/api/products', { params });
      setProducts(data.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchProducts(); }, [search, sort, order]);

  async function addProduct(payload) {
    const { data } = await api.post('/api/products', payload);
    setProducts(prev => [data, ...prev]);
  }

  async function updateProduct(id, payload) {
    const { data } = await api.put(`/api/products/${id}`, payload);
    setProducts(prev => prev.map(p => p.id === id ? data : p));
  }

  async function deleteProduct(id) {
    await api.delete(`/api/products/${id}`);
    setProducts(prev => prev.filter(p => p.id !== id));
  }

  const sorted = useMemo(() => products, [products]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Product Management</h1>
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="md:col-span-2">
          <SearchBar
            search={search}
            setSearch={setSearch}
            sort={sort}
            setSort={setSort}
            order={order}
            setOrder={setOrder}
          />
        </div>
        <div>
          <ProductForm onSubmit={addProduct} />
        </div>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
      {loading ? (
        <div className="animate-pulse text-gray-600">Loading…</div>
      ) : (
        <ProductList items={sorted} onUpdate={updateProduct} onDelete={deleteProduct} />
      )}
    </div>
  );
}