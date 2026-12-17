export const easeOut = [0.22, 1, 0.36, 1];

export function reveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 'some', margin: '0px 0px 32px 0px' },
    transition: { duration: 0.42, delay, ease: easeOut },
  };
}
