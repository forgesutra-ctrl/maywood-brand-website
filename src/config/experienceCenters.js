/** Opens the exact Google Maps place; `query` is the fallback if the place ID ever stops resolving. */
const mapsPlace = (query, placeId) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}&query_place_id=${placeId}`

const mapsEmbed = (query) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`

/** Live experience centers. Single source for the centers page, contact page and booking forms. */
export const EXPERIENCE_CENTERS = [
  {
    name: 'Rajarajeshwari Nagar Experience Center',
    address:
      '34, 4th Cross Rd, RR Nagar via Uttarahalli Main Rd, Vaddara Palya, Kodipur, Bengaluru – 560061',
    phone: '+91 96069 77677',
    directionsUrl: mapsPlace('Maywood Interiors Pvt Ltd, Kodipur, Bengaluru 560061', 'ChIJyyYaAQA_rjsRMagC-sp3VNw'),
    mapEmbedSrc: mapsEmbed('Maywood Interiors Pvt Ltd, Kodipur, Bengaluru 560061'),
  },
  {
    name: 'HSR Layout Experience Center',
    address:
      '106/4A, 1st Main Road, opposite Vibgyor High School, Reliable Residency Layout, Phase 3, Haralur, HSR Layout, Bengaluru – 560102',
    phone: '+91 96866 59524',
    directionsUrl: mapsPlace('Maywood Interiors - Hsr Layout, Haralur, Bengaluru 560102', 'ChIJV55YXIsTrjsRuB-nL-nuZUY'),
    mapEmbedSrc: mapsEmbed('Maywood Interiors - Hsr Layout, Haralur, Bengaluru 560102'),
  },
  {
    name: 'Whitefield Experience Center',
    address: '155/2, Varthur Main Road, opposite Mahatma Gandhi Circle, Bengaluru – 560087',
    phone: '+91 63663 66642',
    // No Google Maps listing for this center yet, so the pin is the landmark opposite it.
    directionsUrl: mapsPlace('Gandhi Circle, Varthur, Bengaluru 560087', 'ChIJeyBv24cNrjsRzzk1wGQAGuk'),
    mapEmbedSrc: mapsEmbed('Gandhi Circle, Varthur, Bengaluru 560087'),
    mapNote: 'Pin shows Gandhi Circle. The center is opposite.',
  },
]

export const telHref = (phone) => `tel:${phone.replace(/\s/g, '')}`
