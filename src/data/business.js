const generatedAssetPath = '/assets/stitch_valentine_mobile_flagship_retail_experience'

export const visualAssets = {
  homeHero: `${generatedAssetPath}/authentic_photography_in_an_upscale_modern_technology_boutique_in_abuja/screen.png`,
  tradeIn: `${generatedAssetPath}/commercial_studio_photography_of_a_premium_multi_brand_consumer_electronics/screen.png`,
  repairs: `${generatedAssetPath}/professional_close_up_photography_of_an_electronics_repair_workshop_desk_a/screen.png`,
  financing: `${generatedAssetPath}/authentic_photography_in_an_upscale_modern_technology_boutique_in_abuja/screen.png`,
  about: `${generatedAssetPath}/commercial_studio_photography_of_a_premium_multi_brand_consumer_electronics/screen.png`,
  catalogue: `${generatedAssetPath}/commercial_studio_photography_of_a_premium_multi_brand_consumer_electronics/screen.png`,
  store: '/assets/hero%20section.jpeg',
  products: {
    iphone: `${generatedAssetPath}/commercial_studio_product_photography_of_a_modern_titanium_flagship_smartphone/screen.png`,
    samsung: `${generatedAssetPath}/commercial_studio_product_photography_of_a_premium_modern_flagship_android/screen.png`,
    redmi: `${generatedAssetPath}/commercial_studio_product_shot_of_a_sleek_modern_smartphone_with_rounded/screen.png`,
    tablet: `${generatedAssetPath}/commercial_product_photography_of_a_sleek_modern_premium_tablet_with_edge_to/screen.png`,
    silverLaptop: `${generatedAssetPath}/commercial_studio_photography_of_a_premium_slim_silver_aluminum_laptop_open_at/screen.png`,
    carbonLaptop: `${generatedAssetPath}/commercial_product_photography_of_a_modern_high_end_black_carbon_fiber_accent/screen.png`,
    smartwatch: `${generatedAssetPath}/commercial_product_photography_of_a_premium_modern_smartwatch_with_rugged/screen.png`,
    headphones: `${generatedAssetPath}/commercial_studio_product_photography_of_high_end_wireless_active_noise/screen.png`,
    earbuds: `${generatedAssetPath}/commercial_studio_product_photography_of_an_open_compact_wireless_earbuds_case/screen.png`,
    speaker: `${generatedAssetPath}/commercial_studio_product_shot_of_a_portable_rugged_cylindrical_bluetooth/screen.png`,
    accessories: `${generatedAssetPath}/commercial_product_photography_of_sleek_tech_accessories_neatly_grouped_a/screen.png`,
  },
}

export const business = {
  name: 'Valentine Mobile',
  legalName: 'Valentine Mobile Ltd',
  city: 'Abuja, Nigeria',
  hours: 'Monday–Saturday, 8:00 AM–8:00 PM',
  whatsapp: '2348066658411',
  phones: [
    { display: '0806 665 8411', tel: '+2348066658411' },
    { display: '0903 114 5047', tel: '+2349031145047' },
    { display: '0906 875 6151', tel: '+2349068756151' },
  ],
  location: {
    name: 'Shop VSG 7',
    address: 'Shop VSG 7, New Banex Plaza, Wuse 2, Abuja.',
    detail: 'New Banex Plaza',
  },
  locations: [
    {
      name: 'Shop VSG 7',
      address: 'Shop VSG 7, New Banex Plaza',
      detail: 'New Banex Plaza',
    },
    {
      name: 'Suite B42',
      address: 'Suite B42, New Banex Plaza, opposite Zenith Bank',
      detail: 'Opposite Zenith Bank',
    },
  ],
  mapsUrl: 'https://maps.google.com/?q=Shop+VSG+7+New+Banex+Plaza+Wuse+2+Abuja',
  assets: {
    logo: '/assets/logo.jpg',
    storePhoto: visualAssets.store,
    homeHero: visualAssets.homeHero,
    tradeIn: visualAssets.tradeIn,
    repairs: visualAssets.repairs,
    financing: visualAssets.financing,
    about: visualAssets.about,
    catalogue: visualAssets.catalogue,
  },
}

export function whatsappUrl(message) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}
