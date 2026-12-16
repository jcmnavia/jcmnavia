'use client';

import {useEffect} from 'react';
import {smoothScrollTo} from '@/app/lib/smooth-scroll';

/**
 * Makes every in-page link (#section) scroll with our own animation, so
 * the jump always lands on its section. Keeps the address bar, the back
 * button and keyboard focus behaving as they would for a normal anchor.
 */
export function AnchorScroll() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
      const id = link?.getAttribute('href')?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      history.pushState(null, '', `#${id}`);
      // The hero is sticky, so once it is stuck its measured position is
      // wherever the page already is. "#top" always means the very top.
      smoothScrollTo(() =>
        id === 'top' ? 0 : target.getBoundingClientRect().top + window.scrollY,
      );
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({preventScroll: true});
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
