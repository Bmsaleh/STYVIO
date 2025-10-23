"use client";
import { useState } from 'react';

export function FiltersBar() {
  const [open, setOpen] = useState(true);
  const chips = ['Minimal', 'Classic', 'Monochrome', 'Tailored', 'Contemporary'];
  return (
    <div className="sticky top-0 z-10 backdrop-blur bg-background/70 py-3 border-b border-muted">
      <div className="flex gap-2 overflow-x-auto">
        <button className="focus-ring px-3 py-1 border rounded" onClick={() => setOpen((o) => !o)}>
          Filters
        </button>
        {chips.map((c) => (
          <button key={c} className="focus-ring px-3 py-1 rounded border hover:bg-white/60">{c}</button>
        ))}
      </div>
      {open && (
        <div className="mt-3 grid grid-cols-2 md:grid-cols-6 gap-2 text-sm">
          <input className="border rounded px-3 py-2" placeholder="Search..." aria-label="Search" />
          <select className="border rounded px-3 py-2" aria-label="Category">
            <option>All Categories</option>
            <option>Clothing</option>
            <option>Shoes</option>
          </select>
          <select className="border rounded px-3 py-2" aria-label="Size">
            <option>All Sizes</option>
            <option>S</option>
            <option>M</option>
            <option>L</option>
          </select>
          <input type="range" min={50} max={1000} defaultValue={300} aria-label="Price" />
          <select className="border rounded px-3 py-2" aria-label="Color">
            <option>Any Color</option>
            <option>Black</option>
            <option>White</option>
            <option>Grey</option>
          </select>
          <select className="border rounded px-3 py-2" aria-label="Sort">
            <option>Relevance</option>
            <option>New In</option>
            <option>Price ↑</option>
            <option>Price ↓</option>
          </select>
        </div>
      )}
    </div>
  );
}
