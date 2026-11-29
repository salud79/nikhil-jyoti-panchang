// Festival dates for Kashi, following the Varanasi Pooja Panchanga tradition.
// https://varanasipooja.com/panchang/tyohar/2027/
// November and December 2026:
// https://varanasipooja.com/parva-calendar/?pm=2026-11
// https://varanasipooja.com/parva-calendar/?pm=2026-12

const festivals = [
  ["2026-11-17", "gopashtami", "गोपाष्टमी"],
  ["2026-11-18", "akshaya-navami", "आँवला नवमी (अक्षय नवमी)"],
  ["2026-11-20", "devutthana", "देवउठनी एकादशी"],
  ["2026-11-21", "tulsi-vivah", "तुलसी विवाह"],
  ["2026-11-23", "vaikuntha-chaturdashi", "वैकुण्ठ चतुर्दशी (हरि-हर मिलन)"],
  ["2026-11-24", "dev-deepawali", "देव दीपावली"],
  ["2026-12-01", "kalabhairav-jayanti", "काल भैरव जयंती"],
  ["2026-12-14", "vivah-panchami", "विवाह पंचमी"],
  ["2026-12-20", "gita-jayanti", "गीता जयंती"],
  ["2026-12-23", "dattatreya-jayanti", "दत्तात्रेय जयंती"],
  ["2026-12-24", "annapurna-jayanti", "अन्नपूर्णा जयंती"],
  ["2027-01-15", "makar-sankranti", "मकर संक्रांति"],
  ["2027-01-25", "sakat-chauth", "सकट चौथ"],
  ["2027-02-06", "mauni-amavasya", "मौनी अमावस्या"],
  ["2027-02-11", "vasant-panchami", "वसंत पंचमी"],
  ["2027-02-13", "ratha-saptami", "रथ सप्तमी"],
  ["2027-02-14", "bhishma-ashtami", "भीष्म अष्टमी"],
  ["2027-02-20", "ravidas-jayanti", "संत रविदास जयंती"],
  ["2027-03-06", "maha-shivaratri", "महाशिवरात्रि"],
  ["2027-03-18", "rangbhari-ekadashi", "रंगभरी एकादशी"],
  ["2027-03-19", "masan-holi", "मणिकर्णिका मसान होली"],
  ["2027-03-21", "holika-dahan", "होलिका दहन"],
  ["2027-03-22", "holi", "होली"],
  ["2027-03-23", "budhwa-mangal", "बुढ़वा मंगल"],
  ["2027-03-30", "sheetala-ashtami", "शीतला अष्टमी"],
  ["2027-04-07", "chaitra-navratri", "चैत्र नवरात्रि आरंभ"],
  ["2027-04-19", "mahavir-jayanti", "महावीर जयंती"],
  ["2027-04-20", "hanuman-jayanti", "हनुमान जयंती"],
  ["2027-05-09", "akshaya-tritiya", "अक्षय तृतीया"],
  ["2027-05-12", "ganga-saptami", "गंगा सप्तमी"],
  ["2027-05-18", "narasimha-jayanti", "नरसिंह जयंती"],
  ["2027-05-20", "buddha-purnima", "बुद्ध पूर्णिमा"],
  ["2027-06-04", "shani-jayanti", "शनि जयंती"],
  ["2027-06-04", "vat-savitri", "वट सावित्री व्रत"],
  ["2027-06-13", "ganga-dussehra", "गंगा दशहरा"],
  ["2027-07-05", "jagannath-rath-yatra", "श्री जगन्नाथ रथयात्रा"],
  ["2027-07-14", "devshayani", "देवशयनी एकादशी"],
  ["2027-07-18", "guru-purnima", "गुरु पूर्णिमा"],
  ["2027-08-04", "hariyali-teej", "हरियाली तीज"],
  ["2027-08-06", "nag-panchami", "नाग पंचमी"],
  ["2027-08-17", "raksha-bandhan", "रक्षाबंधन"],
  ["2027-08-20", "kajari-teej", "कजरी तीज"],
  ["2027-08-23", "hal-shashthi", "हल षष्ठी (ललही छठ)"],
  ["2027-09-03", "hartalika-teej", "हरतालिका तीज"],
  ["2027-09-04", "ganesh-chaturthi", "गणेश चतुर्थी"],
  ["2027-09-04", "rishi-panchami", "ऋषि पंचमी"],
  ["2027-09-06", "lolark-shashthi", "लोलार्क षष्ठी"],
  ["2027-09-08", "radha-ashtami", "राधा अष्टमी"],
  ["2027-09-14", "anant-chaturdashi", "अनंत चतुर्दशी"],
  ["2027-09-17", "vishwakarma-puja", "विश्वकर्मा पूजा"],
  ["2027-09-23", "jivitputrika", "जीवित्पुत्रिका व्रत (जितिया)"],
  ["2027-09-30", "shardiya-navratri", "शारदीय नवरात्रि आरंभ"],
  ["2027-10-09", "vijayadashami", "विजयादशमी (दशहरा)"],
  ["2027-10-10", "bharat-milap", "नाटी इमली भरत मिलाप"],
  ["2027-10-14", "sharad-purnima", "शरद पूर्णिमा"],
  ["2027-10-18", "karwa-chauth", "करवा चौथ"],
  ["2027-10-22", "ahoi-ashtami", "अहोई अष्टमी"],
  ["2027-11-02", "nag-nathaiya", "नाग नथैया"],
  ["2027-11-06", "gopashtami", "गोपाष्टमी"],
  ["2027-11-07", "akshaya-navami", "आँवला नवमी (अक्षय नवमी)"],
  ["2027-11-10", "devutthana", "देवउठनी एकादशी"],
  ["2027-11-11", "tulsi-vivah", "तुलसी विवाह"],
  ["2027-11-13", "vaikuntha-chaturdashi", "वैकुण्ठ चतुर्दशी (हरि-हर मिलन)"],
  ["2027-11-14", "dev-deepawali", "देव दीपावली"],
  ["2027-11-20", "kalabhairav-jayanti", "काल भैरव जयंती"],
  ["2027-12-03", "vivah-panchami", "विवाह पंचमी"],
  ["2027-12-09", "gita-jayanti", "गीता जयंती"],
  ["2027-12-13", "annapurna-jayanti", "अन्नपूर्णा जयंती"],
  ["2027-12-13", "dattatreya-jayanti", "दत्तात्रेय जयंती"],
];

export function getKashiFestivals(latitude, longitude) {
  const byDate = new Map();
  // Restrict these published civil dates to the Varanasi area.
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
      Math.hypot(latitude - 25.3176, (longitude - 82.9739) * 0.9) > 0.15) {
    return byDate;
  }

  for (const [date, id, name] of festivals) {
    if (!byDate.has(date)) byDate.set(date, []);
    byDate.get(date).push({
      date, id: 'kashi-' + id, name,
      tithi: '',
      rule: 'काशी पूजा पंचांग के अनुसार · वाराणसी',
      status: 'regional-calendar',
      validationRequired: false
    });
  }
  return byDate;
}
