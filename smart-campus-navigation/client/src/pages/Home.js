import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-14">
      <section className="px-4 py-10 text-center md:py-14">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
          Navigate Your Campus Smartly 🧭
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 md:text-lg">
          Find buildings, explore facilities, and get directions instantly.
        </p>
        <Link
          to="/map"
          className="mt-8 inline-block rounded-xl bg-emerald-700 px-7 py-3 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-600"
        >
          Open Map 🗺️
        </Link>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-md transition hover:-translate-y-1">
          <h3 className="text-lg font-semibold text-slate-900">Live Map View 🌍</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            View all campus locations clearly on an interactive map.
          </p>
        </article>
        <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-md transition hover:-translate-y-1">
          <h3 className="text-lg font-semibold text-slate-900">Smart Directions 📍</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Find the shortest path between important campus spots.
          </p>
        </article>
        <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-md transition hover:-translate-y-1">
          <h3 className="text-lg font-semibold text-slate-900">Search &amp; Filter 🔎</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Quickly find places by name or category in one click.
          </p>
        </article>
      </section>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Campus Navigator - Smart wayfinding for Sri Eshwar College of Engineering.
      </footer>
    </div>
  );
}
