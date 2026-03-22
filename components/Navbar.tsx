const links = [
  ['About', '#about'],
  ['Education', '#education'],
  ['Experience', '#experience'],
  ['Leadership', '#leadership'],
  ['Skills', '#skills'],
  ['Contact', '#contact']
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-black tracking-tight text-slate-900">
          Pamel<span className="text-orange-500">.</span>
        </a>
        <nav className="hidden gap-6 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-slate-600 transition hover:text-sky-600">
              {label}
            </a>
          ))}
        </nav>
        <a href="/admin/login" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700">
          Admin
        </a>
      </div>
    </header>
  );
}
