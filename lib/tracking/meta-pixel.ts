export function trackMetaPixel(eventName: string, data = {}) {
  if (typeof window === "undefined") return;

  const fbq = (window as any).fbq;

  if (!fbq) {
    console.warn("Meta Pixel não carregado");
    return;
  }

  fbq("track", eventName, data);
}
