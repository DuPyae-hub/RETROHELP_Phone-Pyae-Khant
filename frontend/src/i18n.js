import { useState } from 'react'

const translations = {
  en: {
    home: 'Home',
    artCenters: 'ART Centers',
    resources: 'Resource Library',
    contact: 'Contact',
    mission: 'Mission',
    quickLinks: 'Quick Links',
    legal: 'Legal / GDPR',
    emergency: 'Emergency',
    missionText: 'Providing privacy-first access to ART support.',
    privacyPolicy: 'Privacy Policy',
    terms: 'Terms',
    gdpr: 'GDPR',
    emergencyText: "If you're in immediate danger, contact local emergency services.",

    heroSubtitle: 'Connecting patients to ART Centers and clinics.',
    findArtCenters: 'Find ART Centers',
    learnMore: 'Learn more',

    patientDashboardTitle: 'Patient Dashboard',
    findArtCenter: 'Find ART Center',
    resourceLibrary: 'Resource Library',
    myPillRequests: 'My Pill Requests',
    receivePill: 'Receive Pill',
    noPendingPills: 'No pending pills.',
    loading: 'Loading...',

    clinicStaffDashboardTitle: 'Clinic Staff Dashboard',
    incomingPatientNavigation: 'Incoming Patient Navigation',
    createPillRequest: 'Create Pill Request',
    pillDispenseManagement: 'Pill Dispense Management',
    markGiven: 'Mark Given',
    noReceivedPills: 'No received pills.',
    noIncomingNavigations: 'No incoming navigations.',

    adminDashboardTitle: 'Admin Dashboard',
    manageUsers: 'Manage Users',
    messages: 'Messages',
    verifyArtCenters: 'Verify ART Centers',
    verified: 'Verified',
    unverified: 'Unverified',
    unverify: 'Unverify',
    verify: 'Verify',

    townshipSearchPlaceholder: 'Township / Area',
    startLocationOptional: 'Start location (optional)',
    request: 'Request',
    requestSubmitted: 'Request submitted. Staff will follow up.',

    noResourcesYet: 'No resources yet.',
    noMessagesYet: 'No messages yet.',
  },
  my: {
    home: 'ပင်မစာမျက်နှာ',
    artCenters: 'ART Centers', // rule: keep English script
    resources: 'အရင်းအမြစ်များ',
    contact: 'ဆက်သွယ်ရန်',
    mission: 'ရည်မှန်းချက်',
    quickLinks: 'လျင်မြန်သောလင့်ခ်များ',
    legal: 'ဥပဒေ / GDPR',
    emergency: 'အရေးပေါ်',
    missionText: 'ART ဝန်ဆောင်မှုများကို ကိုယ်ရေးလုံခြုံစွာ ဝင်ရောက်နိုင်အောင် ကူညီပေးသည်။',
    privacyPolicy: 'ကိုယ်ရေးလုံခြုံမှု မူဝါဒ',
    terms: 'စည်းကမ်းချက်များ',
    gdpr: 'GDPR',
    emergencyText: 'အရေးပေါ် အန္တရာယ် ကြုံရပါက ဒေသခံ အရေးပေါ် ဝန်ဆောင်မှုများကို ဆက်သွယ်ပါ။',

    heroSubtitle: 'လူနာများကို ART Centers နှင့် ဆေးရုံများနှင့် ချိတ်ဆက်ပေးသည်။',
    findArtCenters: 'ART Centers ကို ရှာဖွေသည်',
    learnMore: 'ပိုမိုသိရှိပါ',

    patientDashboardTitle: 'လူနာ ဒက်ရှဘုတ်',
    findArtCenter: 'ART Center ရှာဖွေသည်',
    resourceLibrary: 'အရင်းအမြစ် စာကြည့်တိုက်',
    myPillRequests: 'ကျွန်ုပ်၏ ဆေးတောင်းဆိုချက်များ',
    receivePill: 'ဆေး လက်ခံသည်',
    noPendingPills: 'လက်ကျန် တောင်းဆိုချက် မရှိပါ',
    loading: 'စောင့်ဆိုင်းနေသည်...',

    clinicStaffDashboardTitle: 'ဆေးခန်း/ဆေးရုံ ဝန်ထမ်း ဒက်ရှဘုတ်',
    incomingPatientNavigation: 'လူနာ တောင်းဆိုမှု လမ်းညွှန်ချက်များ',
    createPillRequest: 'ဆေးတောင်းဆိုချက် ဖန်တီးရန်',
    pillDispenseManagement: 'ဆေး ဖြန့်ဝေမှု စီမံခန့်ခွဲခြင်း',
    markGiven: 'ပေးပြီးအဖြစ် မှတ်သားရန်',
    noReceivedPills: 'ပေးပြီးဆေးများ မရှိပါ',
    noIncomingNavigations: 'လက်ခံရန် တောင်းဆိုချက်များ မရှိပါ။',

    adminDashboardTitle: 'အုပ်ချုပ်သူ ဒက်ရှဘုတ်',
    manageUsers: 'အသုံးပြုသူများ စီမံခန့်ခွဲခြင်း',
    messages: 'မက်ဆေ့ခ်ျများ',
    verifyArtCenters: 'ART Centers များကို အတည်ပြုပါ',
    verified: 'အတည်ပြုပြီး',
    unverified: 'အတည်မပြုသေး',
    unverify: 'အတည်မပြု',
    verify: 'အတည်ပြု',

    townshipSearchPlaceholder: 'မြို့နယ် / ရပ်ကွက်',
    startLocationOptional: 'အစတည်နေရာ (ရွေးချယ်နိုင်သည်)',
    request: 'တောင်းဆို',
    requestSubmitted: 'တောင်းဆိုပြီးပါပြီ။ ဝန်ထမ်းများ လာစစ်ဆေးပါမည်။',

    noResourcesYet: 'အရင်းအမြစ် မရှိသေးပါ။',
    noMessagesYet: 'မက်ဆေ့ခ်ျ မရှိသေးပါ။',
  },
}

export function useLocale() {
  const [locale, setLocale] = useState(() => {
    try {
      return localStorage.getItem('retrohelp_locale') || 'en'
    } catch {
      return 'en'
    }
  })

  const toggle = () => {
    setLocale((prev) => {
      const next = prev === 'en' ? 'my' : 'en'
      try {
        localStorage.setItem('retrohelp_locale', next)
      } catch {
        /* ignore */
      }
      return next
    })
  }

  return { locale, t: translations[locale] ?? translations.en, toggle }
}

