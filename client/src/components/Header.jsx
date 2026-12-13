import { useEffect, useState } from 'react';

export default function Header() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header${stuck ? ' is-stuck' : ''}`}>
      <div className="header__inner">
        <a href="#top" aria-label="Green Recycle Mission — home">
          <img className="header__logo" src="/logo.webp" alt="Green Recycle Mission" />
        </a>
      </div>
    </header>
  );
}
