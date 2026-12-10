// Plato's sectors: the way a person browsing for clients thinks about them, mapped to every data source we hold.
export const SECTORS20 = {
  retail: 'Retail and ecommerce', fashion: 'Fashion, beauty and luxury', fmcg: 'Food, drink and FMCG', alcohol: 'Alcohol and drinks', restaurants: 'Restaurants and food to go',
  finance: 'Banking and financial services', insurance: 'Insurance', travel: 'Travel and airlines', leisure: 'Leisure, attractions and hospitality', health: 'Health and pharma',
  wellbeing: 'Fitness and wellbeing', tech: 'Tech and software', telecom: 'Telecoms and broadband', auto: 'Automotive and mobility', energy: 'Energy and utilities',
  property: 'Property and home', charity: 'Charity and not-for-profit', public: 'Public sector and education', b2b: 'B2B and industrial', prof: 'Professional services',
  media: 'Entertainment and media', gaming: 'Gaming and betting'
};
// What belongs where. Shared by every prompt that puts a brand in a sector, so they all agree.
export const SECTOR_GUIDE = `How to choose a sector:
- fashion: clothing, footwear, sportswear, bags and accessories, jewellery and watches, beauty, cosmetics, fragrance, skincare, haircare, luxury goods, and the shops that mainly sell these. A watchmaker or a luxury boutique is fashion.
- retail: supermarkets, department stores, general merchandise, homeware, gifts, electricals, marketplaces, pet shops and other shops that are not mainly fashion or beauty.
- fmcg: packaged food, soft drinks, bottled water, tea and coffee, snacks, confectionery, dairy, household cleaning and personal care products (not beauty, not alcohol).
- alcohol: beer, cider, wine, spirits, breweries, distilleries and wine merchants.
- restaurants: restaurants, cafés, bakeries, food to go, takeaways, food-led pub groups and food delivery.
- leisure: attractions, theme parks, zoos, cinemas, theatres, venues, bowling, wet-led pubs and bars, hotels, holiday parks and other hospitality.
- travel: airlines, tour operators, travel agents, cruise, rail, coach and bus companies, travel booking sites.
- finance: banks, building societies, payments, lending, investing, pensions, crypto. insurance: insurers and insurance comparison.
- health: pharmacies, pharma, medical, opticians, dental, health insurance and care providers. wellbeing: gyms, fitness, sports nutrition, mental wellbeing apps.
- tech: software, hardware, consumer electronics makers, apps and platforms. telecom: mobile, broadband and TV providers.
- auto: car makers, dealers, car marketplaces, EV charging, bikes and scooters.
- property: house builders, estate agents, property portals, home improvement, furniture makers, DIY.
- media: broadcasters, publishers, streaming, music, film, sport rights. gaming: video games, betting, lotteries, casinos, bingo.
- charity: charities and not-for-profits. public: government, councils, NHS bodies, universities, schools. prof: law, accountancy, consulting, recruitment. b2b: industrial, manufacturing, construction, wholesale, logistics and other business-to-business. energy: energy and water utilities.
- An auction house is prof unless it mainly sells luxury goods. When nothing fits well, pick the closest. If you do not recognise the organisation and cannot tell from its name, answer "" rather than guess.`;
export const CLS_V = 3;
