export const clientConfig = {
  brandName: "Evandro",
  productName: "Curso de Rastreamento com IA",

  domain: "", // domínio provisório Vercel — gerado no deploy
  checkoutUrl: "", // preencher quando disponível
  supportEmail: "", // preencher

  colors: {
    primary: "#4A3B7A", // roxo profundo muted
    secondary: "#2E6B6B", // teal escuro
  },

  tracking: {
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID,
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID,
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  },
};
