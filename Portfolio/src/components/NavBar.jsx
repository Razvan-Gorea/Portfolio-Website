const links = [
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

function NavBar() {
  return (
    <header className="sticky top-0 z-40 bg-canvas border-b border-edge">
      <nav className="mx-auto max-w-[56rem] px-4 sm:px-6 h-14 flex items-center justify-between" aria-label="Main">
        <a href="#top" className="font-display font-bold text-ink">
          Razvan Gorea
        </a>
        <ul className="flex items-center gap-5 sm:gap-7">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="text-sm text-ink-muted hover:text-ink transition-colors">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
