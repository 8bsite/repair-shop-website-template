'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> marked data-loop="on" while its first screen (.op-stage) is visible and "off" when it is not. */
export default function LoopSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [loop, setLoop] = useState<'on' | 'off' | undefined>(undefined);
  useEffect(() => {
    const stage = ref.current?.querySelector('.op-stage');
    if (!stage || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setLoop(entry.isIntersecting ? 'on' : 'off'); });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-loop={loop} />;
}
