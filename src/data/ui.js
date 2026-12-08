export const strings = {
  en: {
    skip: 'Skip to menu', language: 'Menu language', menu: 'Menu categories',
    visit: 'Visit us', search: 'Search the menu', searchPlaceholder: 'Search menu…',
    clear: 'Clear search', empty: 'No items found', tryAgain: 'Try a different name, ingredient, or category.',
    from: 'From', currency: 'MMK', details: 'View details for', close: 'Close details',
    options: 'Options & prices', bestSeller: 'Best Seller', signature: 'Signature',
    new: 'New', soldOut: 'Sold Out', top: 'Back to top', hours: 'Opening hours',
    address: 'Find us', contact: 'Contact', directions: 'Get directions', socials: 'Social media',
    orderByPhone: 'Order by phone', callNow: 'Call now', closeDialog: 'Close',
    wechat: 'WeChat', wechatTitle: 'Order with WeChat',
    wechatDescription: 'Scan the QR code to order',
    wechatQrAlt: 'the dose COFFEEHOUSE WeChat QR code',
    wechatQrPlaceholder: 'Add wechat-qr.webp to public/images',
    wechatCafeName: 'the dose COFFEEHOUSE', wechatScan: 'Scan to Order',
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
    orderByPhone: 'ဖုန်းဖြင့် မှာယူရန်', callNow: 'ဖုန်းခေါ်ရန်', closeDialog: 'ပိတ်ရန်',
    wechat: 'WeChat', wechatTitle: 'WeChat ဖြင့် မှာယူရန်',
    wechatDescription: 'မှာယူရန် QR code ကို scan ဖတ်ပါ',
    wechatQrAlt: 'the dose COFFEEHOUSE ၏ WeChat QR code',
    wechatQrPlaceholder: 'public/images ထဲသို့ wechat-qr.webp ထည့်ပါ',
    wechatCafeName: 'the dose COFFEEHOUSE', wechatScan: 'Scan ဖတ်ပြီး မှာယူရန်',
    menuTitle: 'မီနူး',
  },
  'zh-Hans': {
    skip: '跳转到菜单', language: '菜单语言', menu: '菜单分类',
    visit: '到店信息', search: '搜索菜单', searchPlaceholder: '搜索菜单…',
    clear: '清除搜索', empty: '未找到相关菜品', tryAgain: '请换个名称、食材或分类试试。',
    from: '起价', currency: 'MMK', details: '查看详情', close: '关闭详情',
    options: '规格与价格', bestSeller: '热卖', signature: '招牌',
    new: '新品', soldOut: '已售罄', top: '返回顶部', hours: '营业时间',
    address: '门店地址', contact: '联系我们', directions: '获取路线', socials: '社交媒体',
    orderByPhone: '电话点单', callNow: '立即拨打', closeDialog: '关闭',
    wechat: '微信', wechatTitle: '通过微信下单',
    wechatDescription: '扫描二维码下单',
    wechatQrAlt: 'the dose COFFEEHOUSE 微信二维码',
    wechatQrPlaceholder: '请将 wechat-qr.webp 放入 public/images',
    wechatCafeName: 'the dose COFFEEHOUSE', wechatScan: '扫码下单',
    menuTitle: '菜单',
  },
}

export const languageOptions = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'my', label: 'မြန်မာ', name: 'မြန်မာ' },
  { id: 'zh-Hans', label: '中文', name: '简体中文' },
]

export function localize(value, language) {
  return typeof value === 'string' ? value : (value?.[language] ?? value?.en ?? '')
}

const priceFormats = {
  en: new Intl.NumberFormat('en'),
  my: new Intl.NumberFormat('my-MM', { numberingSystem: 'mymr' }),
  'zh-Hans': new Intl.NumberFormat('zh-CN', { numberingSystem: 'latn', useGrouping: true }),
}

export function formatPrice(price, language) {
  return priceFormats[language].format(price)
}
