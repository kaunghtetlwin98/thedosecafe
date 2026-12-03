export const strings = {
  en: {
    skip: 'Skip to menu', language: 'Menu language', menu: 'Menu categories',
    visit: 'Visit us', search: 'Search the menu', searchPlaceholder: 'Search menu…',
    clear: 'Clear search', empty: 'No items found', tryAgain: 'Try a different name, ingredient, or category.',
    from: 'From', currency: 'MMK', details: 'View details for', close: 'Close details',
    options: 'Options & prices', bestSeller: 'Best Seller', signature: 'Signature',
    new: 'New', soldOut: 'Sold Out', top: 'Back to top', hours: 'Opening hours',
    address: 'Find us', contact: 'Contact', directions: 'Get directions', socials: 'Social media',
    menuTitle: 'Menu',
  },
  my: {
    skip: 'မီနူးသို့ သွားရန်', language: 'မီနူး ဘာသာစကား', menu: 'မီနူး အမျိုးအစားများ',
    visit: 'ဆိုင်သို့ လာရောက်ရန်', search: 'မီနူးတွင် ရှာရန်', searchPlaceholder: 'မီနူးတွင် ရှာရန်…',
    clear: 'ရှာဖွေမှု ရှင်းရန်', empty: 'ရှာဖွေသည့် မီနူး မတွေ့ပါ', tryAgain: 'အမည်၊ ပါဝင်ပစ္စည်း သို့မဟုတ် အမျိုးအစား တစ်ခုခုဖြင့် ထပ်ရှာကြည့်ပါ။',
    from: 'မှစ၍', currency: 'ကျပ်', details: 'အသေးစိတ် ကြည့်ရန်', close: 'အသေးစိတ် ပိတ်ရန်',
    options: 'ရွေးချယ်စရာများနှင့် ဈေးနှုန်းများ', bestSeller: 'ရောင်းအားအကောင်းဆုံး', signature: 'ဆိုင်၏အထူးမီနူး',
    new: 'အသစ်', soldOut: 'ကုန်သွားပါပြီ', top: 'အပေါ်သို့ ပြန်သွားရန်', hours: 'ဆိုင်ဖွင့်ချိန်',
    address: 'ဆိုင်လိပ်စာ', contact: 'ဆက်သွယ်ရန်', directions: 'လမ်းညွှန် ကြည့်ရန်', socials: 'လူမှုကွန်ရက်',
    menuTitle: 'မီနူး',
  },
}

export const languageOptions = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'my', label: 'မြန်မာ', name: 'မြန်မာ' },
]

export function localize(value, language) {
  return typeof value === 'string' ? value : (value?.[language] ?? value?.en ?? '')
}

const priceFormats = {
  en: new Intl.NumberFormat('en'),
  my: new Intl.NumberFormat('my-MM', { numberingSystem: 'mymr' }),
}

export function formatPrice(price, language) {
  return priceFormats[language].format(price)
}
