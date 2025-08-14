import React, { useState } from 'react';

export default function ProductItem({ item, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(item.name);
  const [description, setDescription] = useState(item.description || '');

  async function save() {
    await onUpdate(item.id, { name, description });
    setEditing(false);
  }

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      {editing ? (
        <div className="space-y-2">
          <input className="w-full border rounded p-2" value={name} onChange={e => setName(e.target.value)} />
          <textarea className="w-full border rounded p-2" rows={3} value={description} onChange={e => setDescription(e.target.value)} />
          <div className="flex gap-2">
            <button onClick={save} className="px-3 py-1 rounded-2xl bg-black text-white">Save</button>
            <button onClick={() => setEditing(false)} className="px-3 py-1 rounded-2xl border">Cancel</button>
          </div>
        </div>
      ) : (
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-lg">{item.name}</h3>
            <div className="flex gap-2">
              <button onClick={() => setEditing(true)} className="px-3 py-1 rounded-2xl border">Edit</button>
              <button onClick={() => onDelete(item.id)} className="px-3 py-1 rounded-2xl bg-red-600 text-white">Delete</button>
            </div>
          </div>
          {item.description && <p className="text-gray-700">{item.description}</p>}
          <p className="text-xs text-gray-500">ID: {item.id}</p>
        </div>
      )}
    </div>
  );
}