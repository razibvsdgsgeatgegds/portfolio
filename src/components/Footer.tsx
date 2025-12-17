import React from 'react';

export default function Footer() {
  return (
    <footer className="py-8 bg-zinc-950 border-t border-white/5 text-center text-zinc-500 text-sm">
      <p>© {new Date().getFullYear()} Muhammad Razi. All rights reserved.</p>
      <p className="mt-2">Designed with <span className="text-indigo-500">♥</span> and React.</p>
    </footer>
  );
}