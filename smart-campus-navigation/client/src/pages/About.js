import React from 'react';

export default function About() {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-md">
      <h1 className="text-3xl font-bold text-slate-900">About Campus Navigator 🎓</h1>
      <p className="mt-4 leading-7 text-slate-600">
        This project is a Smart Campus Navigation System designed to help students and visitors
        easily navigate inside the campus. It provides real-time location search, filtering, and
        shortest path routing between buildings.
      </p>

      <div className="mt-8">
        <h2 className="text-xl font-semibold text-slate-900">Features ✨</h2>
        <ul className="mt-3 space-y-2 text-slate-600">
          <li>- Interactive campus map</li>
          <li>- Smart routing system</li>
          <li>- Clean and responsive user interface</li>
          <li>- Easy navigation between campus locations</li>
        </ul>
      </div>
    </div>
  );
}
