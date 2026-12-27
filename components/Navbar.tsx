"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Brand, Links, Book } from "./Common";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-black/10">
      <nav
        aria-label="Main"
        className="max-w-6xl mx-auto px-5 flex items-center justify-between h-19 text-sm font-medium"
      >
        <Brand />
        <div className="hidden md:flex gap-9">
          <Links />
        </div>
        <div className="hidden md:block">
          <Book>Book a 15-Min Call</Book>
        </div>
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        {open && (
          <div
            onClick={() => setOpen(false)}
            className="absolute top-full inset-x-0 bg-white p-6 grid gap-5 shadow-md md:hidden"
          >
            <Links />
            <Book>Book a 15-Min Call</Book>
          </div>
        )}
      </nav>
    </header>
  );
}
