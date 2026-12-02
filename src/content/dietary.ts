// Dietary marks from the restaurant's printed menu (Amritsar Junction Menu A4, December 2026), keyed by POS menu item id.
//   V   vegetarian, as printed on the menu
//   GF  gluten-free friendly
// The POS has no dietary fields, so they live here. A dish the menu prints without V can still be meat-free;
// the Veg / Non-veg filter works that out separately (src/lib/menu.ts). Add marks here when a dish is added to the POS.
export type DietaryMark = 'V' | 'GF';

export const dietary: Record<number, DietaryMark[]> = {
  671: ['V'], // Pani Puri (6 Pcs)
  673: ['V', 'GF'], // Sweet Potato Chaat
  675: ['V'], // Samosa Chaat
  677: ['V'], // Bhalla Papdi Chaat
  678: ['V'], // Aloo Tikki Chaat
  672: ['V'], // Papdi Chaat
  674: ['V'], // Dahi Puri (6 Pcs)
  676: ['V', 'GF'], // Dahi Bhalla
  827: ['V'], // Samosa (2 Pcs)
  683: ['V', 'GF'], // Tandoori Paneer Tikka
  686: ['V', 'GF'], // Achari Paneer Tikka
  688: ['V'], // Tandoori Soya Chaap Tikka
  689: ['V'], // Achari Soya Chaap
  684: ['V', 'GF'], // Malai Paneer Tikka
  687: ['V', 'GF'], // Mushroom Tikka
  691: ['V'], // Malai Soya Chaap
  690: ['V', 'GF'], // Anjeer Paneer Tikka
  693: ['V'], // Vegetable Momos – Steamed / Fried
  694: ['V'], // Vegetable Momos – Chilli / Tandoori / Jhol
  707: ['V'], // Veg Noodles
  700: ['V'], // Chilli Mushroom
  697: ['V'], // Veg Manchurian (Dry / Gravy)
  698: ['V'], // Gobhi Manchurian (Dry / Gravy)
  699: ['V'], // Chilli Paneer
  702: ['V'], // Paneer 65
  703: ['V'], // Soya Chaap 65
  706: ['V'], // Honey Chilli Potato
  705: ['V'], // Mushroom 65
  718: ['GF'], // Tandoori Chicken Tikka
  829: ['GF'], // Tandoori Chicken
  719: ['GF'], // Malai Chicken Tikka
  717: ['GF'], // Seekh Kabab (Lamb / Chicken)
  716: ['GF'], // Dynamite Chicken
  720: ['GF'], // Pahadi Chicken Tikka
  722: ['GF'], // Bhatti da Murga
  724: ['GF'], // Tangri Kabab
  725: ['GF'], // Blanket Kabab (Lamb / Chicken)
  721: ['GF'], // Tandoori Lamb Cutlets (4 Pcs)
  728: ['GF'], // Tandoori Fish
  729: ['GF'], // Tandoori Fish Tikka
  730: ['GF'], // Tandoori Prawns
  733: ['V', 'GF'], // Dal Makhani Junction
  734: ['V', 'GF'], // Dal Tadka Amritsari
  735: ['V', 'GF'], // Dhaba Dal Tadka
  745: ['V', 'GF'], // Amritsari Chole
  744: ['V', 'GF'], // Sarson Ka Saag
  736: ['V', 'GF'], // Paneer Tikka Butter Masala
  740: ['V', 'GF'], // Malai Paneer Tikka Masala
  738: ['V', 'GF'], // Shahi Paneer
  737: ['V', 'GF'], // Kadai Paneer
  742: ['V', 'GF'], // Palak Paneer
  739: ['V', 'GF'], // Paneer Bhurji
  741: ['V'], // Malai Kofta
  743: ['V'], // Chaap Tikka Masala
  746: ['GF'], // Butter Chicken – Bone / Boneless (Amritsari Style)
  747: ['GF'], // Chicken Tikka Masala
  748: ['GF'], // Karahi Chicken
  750: ['GF'], // Rara Chicken
  749: ['GF'], // Kali Mirch Chicken
  751: ['GF'], // Methi Chicken
  752: ['GF'], // Tawa Chicken
  754: ['GF'], // Goat Masala (Bone-In)
  779: ['V'], // Aloo Kulcha
  780: ['V'], // Gobhi Kulcha
  781: ['V'], // Paneer Kulcha
  782: ['V'], // Mix Kulcha
  807: ['V'], // Tandoori Dum Veg Biryani
  808: ['V'], // Tandoori Dum Paneer Biryani
  809: ['V'], // Tandoori Dum Chaap Biryani
};
