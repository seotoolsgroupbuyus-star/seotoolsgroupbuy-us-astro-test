/** Existing product-matched logo files checked against the GitHub public asset tree. */
export const productLogoAssets={
  "ahrefs": "/assets/images/hero-logos/ahrefs.png",
  "canva": "/assets/images/hero-logos/canva.png",
  "chatgpt": "/assets/images/hero-logos/chatgpt.png",
  "coursera": "/assets/images/product-logos/coursera.svg",
  "elevenlabs": "/assets/images/product-logos/elevenlabs.svg",
  "envato-elements": "/assets/images/hero-logos/envato-elements.png",
  "freepik": "/assets/images/product-logos/freepik.svg",
  "midjourney": "/assets/images/product-logos/midjourney.svg",
  "moz": "/assets/images/hero-logos/moz.png",
  "netflix": "/assets/images/product-logos/netflix.svg",
  "prezi": "/assets/images/product-logos/prezi.svg",
  "scribd": "/assets/images/product-logos/scribd.svg",
  "semrush-group-buy": "/assets/images/hero-logos/semrush.png",
  "similarweb": "/assets/images/product-logos/similarweb.svg",
  "skillshare": "/assets/images/product-logos/skillshare.svg",
  "storyblocks": "/assets/images/product-logos/storyblocks.svg",
  "udemy": "/assets/images/product-logos/udemy.svg",
  "unbounce": "/assets/images/product-logos/unbounce.svg",
  "vyond": "/assets/images/product-logos/vyond.svg"
};
export function productLogoAsset(slug){return productLogoAssets[slug]||null;}
