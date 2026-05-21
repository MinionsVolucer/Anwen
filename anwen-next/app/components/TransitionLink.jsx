'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

const NAV_DELAY_MS = 900;

export default function TransitionLink({ href, children, className, ...rest }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (!href || typeof href !== 'string') return;
    if (href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;

    const [pathOnly] = href.split('#');
    if (pathOnly === pathname || pathOnly === '') {
      // mesma rota — deixa o âncora funcionar normalmente
      return;
    }

    e.preventDefault();

    const curtain = document.querySelector('.page-transition');
    if (curtain) curtain.classList.add('is-active');

    const pageContent = document.querySelector('.page-content');
    if (pageContent) pageContent.classList.remove('is-loaded');

    window.setTimeout(() => {
      router.push(href);
    }, NAV_DELAY_MS);
  };

  return (
    <Link href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
