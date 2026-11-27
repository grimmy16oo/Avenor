import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react';

export type AppLanguage = 'en' | 'bn';
const STORAGE_KEY = 'avenor-language';

const bn: Record<string, string> = {
  Home: 'হোম', Sales: 'বিক্রয়', Credit: 'ঋণ', Expenses: 'খরচ', Ledger: 'খাতা', Inventory: 'পণ্যসম্ভার', Profile: 'প্রোফাইল',
  'Business Overview': 'ব্যবসার সারসংক্ষেপ', Today: 'আজ', 'Net Cash Flow': 'নিট নগদ প্রবাহ',
  'Sales less expenses': 'বিক্রয় থেকে খরচ বাদ', "Today's Sales": 'আজকের বিক্রয়', "Today's Expenses": 'আজকের খরচ',
  'Track your business revenue.': 'আপনার ব্যবসার আয় দেখুন।', 'Know where your money goes.': 'আপনার টাকা কোথায় খরচ হয় দেখুন।',
  'Keep your products in order.': 'আপনার পণ্য গুছিয়ে রাখুন।', 'Manage your business workspace.': 'আপনার ব্যবসার তথ্য পরিচালনা করুন।',
  'Business Snapshot': 'ব্যবসার চিত্র', 'App Preferences': 'অ্যাপ পছন্দসমূহ', Preferences: 'পছন্দসমূহ',
  Notifications: 'বিজ্ঞপ্তি', 'Get updates about your business': 'ব্যবসার আপডেট পান', Currency: 'মুদ্রা',
  'Bangladeshi Taka': 'বাংলাদেশি টাকা', Appearance: 'চেহারা', 'Avenor dark theme': 'অ্যাভেনর ডার্ক থিম', Dark: 'ডার্ক',
  'About Avenor': 'অ্যাভেনর সম্পর্কে', 'Business finances, made clearer.': 'ব্যবসার হিসাব হোক আরও পরিষ্কার।',
  'Business Information': 'ব্যবসার তথ্য', BUSINESS: 'ব্যবসা', 'Credit & Financing': 'ঋণ ও অর্থায়ন',
  'Business trust and verification': 'ব্যবসার আস্থা ও যাচাইকরণ', 'Lender Portal': 'ঋণদাতা পোর্টাল',
  'Separate officer demo workspace': 'ব্যাংক কর্মকর্তার ডেমো কর্মক্ষেত্র', 'CASH BALANCE': 'নগদ স্থিতি', 'CUSTOMER DUES': 'গ্রাহকের বাকি',
  'Good morning,': 'শুভ সকাল,', 'Good afternoon,': 'শুভ অপরাহ্ন,', 'Good evening,': 'শুভ সন্ধ্যা,',
  "Here's your business at a glance.": 'এক নজরে আপনার ব্যবসার অবস্থা।', 'Quick Actions': 'দ্রুত কাজ',
  'Financial Performance': 'আর্থিক অবস্থা', 'Outstanding Dues': 'বকেয়া পাওনা', 'Recent Transactions': 'সাম্প্রতিক লেনদেন',
  'Credit Score': 'ক্রেডিট স্কোর', 'View all': 'সব দেখুন', 'See all →': 'সব দেখুন →',
  'Sales Today': 'আজকের বিক্রয়', 'Sales Overview': 'বিক্রয়ের সারসংক্ষেপ', 'Last 7 days': 'গত ৭ দিন',
  'Last 30 days': 'গত ৩০ দিন', 'Last 3 months': 'গত ৩ মাস', 'Last year': 'গত বছর',
  'Add New Sale': 'নতুন বিক্রয় যোগ করুন', 'Recent Sale Details': 'সাম্প্রতিক বিক্রয়ের বিবরণ',
  'No sales have been recorded yet.': 'এখনও কোনো বিক্রয় যোগ করা হয়নি।', 'Save Sale': 'বিক্রয় সংরক্ষণ',
  'Item or sale description': 'পণ্য বা বিক্রয়ের বিবরণ', 'Amount (BDT)': 'পরিমাণ (টাকা)',
  'Total Expenses': 'মোট খরচ', 'This Month': 'এই মাস', 'Add Expense': 'খরচ যোগ করুন', 'Expense History': 'খরচের ইতিহাস',
  'Inventory Overview': 'পণ্যের সারসংক্ষেপ', 'Add Item': 'পণ্য যোগ করুন', 'Low stock': 'কম মজুত', 'In stock': 'মজুত আছে',
  'Record Payment': 'পেমেন্ট লিখুন', 'Customer Dues': 'গ্রাহকের বাকি', 'Total outstanding': 'মোট বকেয়া',
  English: 'ইংরেজি', Bangla: 'বাংলা', Language: 'ভাষা', 'App language': 'অ্যাপের ভাষা',
  'Language changed to English': 'অ্যাপের ভাষা ইংরেজি করা হয়েছে',
};

Object.assign(bn, {
  'Add Sale': 'বিক্রয় যোগ', 'Voice Entry': 'ভয়েস এন্ট্রি', '7-day cash flow': '৭ দিনের নগদ প্রবাহ',
  'Demo data': 'ডেমো তথ্য', 'Daily sales trend · sample week': 'দৈনিক বিক্রয়ের ধারা · নমুনা সপ্তাহ',
  'Illustrative only · not bank-verified': 'শুধুই উদাহরণ · ব্যাংক যাচাইকৃত নয়', 'Net flow': 'নিট প্রবাহ',
  'Sample score · demo only': 'নমুনা স্কোর · শুধু ডেমো', 'View insights': 'বিশ্লেষণ দেখুন',
  'Illustrative analysis, not a lender decision': 'উদাহরণমূলক বিশ্লেষণ, ঋণদাতার সিদ্ধান্ত নয়',
  'Customer balances to follow up': 'গ্রাহকের বকেয়া আদায় করুন', 'Product Catalog': 'পণ্যের তালিকা',
  'Search products': 'পণ্য খুঁজুন', All: 'সব', Menswear: 'পুরুষদের পোশাক', Sarees: 'শাড়ি', Accessories: 'অনুষঙ্গ',
  'No products found.': 'কোনো পণ্য পাওয়া যায়নি।', 'ITEMS IN STOCK': 'মজুত পণ্য', 'across your catalog': 'আপনার পণ্যের তালিকায়',
  'LOW STOCK': 'কম মজুত', 'items to replenish': 'পুনরায় মজুত করতে হবে', 'Expense History': 'খরচের ইতিহাস',
  'Search expenses': 'খরচ খুঁজুন', Category: 'ধরন', 'Date · Newest': 'তারিখ · নতুন আগে',
  'Date · Oldest': 'তারিখ · পুরোনো আগে', 'No expenses match your search.': 'আপনার খোঁজের সঙ্গে কোনো খরচ মেলেনি।',
  '8% more than last month': 'গত মাসের চেয়ে ৮% বেশি', Records: 'টি রেকর্ড', 'Record payment': 'পেমেন্ট লিখুন',
  'WhatsApp reminder': 'হোয়াটসঅ্যাপ রিমাইন্ডার', 'Enter an item or sale description.': 'পণ্য বা বিক্রয়ের বিবরণ লিখুন।',
  'Enter an amount greater than zero.': 'শূন্যের চেয়ে বেশি পরিমাণ লিখুন।', 'vs last month': 'গত মাসের তুলনায়',
  'This stays in the frontend demo only.': 'এটি শুধু ফ্রন্টএন্ড ডেমোতে থাকবে।', Confirm: 'নিশ্চিত করুন',
  Cancel: 'বাতিল', Save: 'সংরক্ষণ', Edit: 'সম্পাদনা', Delete: 'মুছুন', Search: 'খুঁজুন', Close: 'বন্ধ করুন',
  'Cash Flow': 'নগদ প্রবাহ', 'Cash flow': 'নগদ প্রবাহ', 'Sales consistency': 'বিক্রয়ের ধারাবাহিকতা',
  'Inventory records': 'পণ্যের হিসাব', 'Repayment history': 'পরিশোধের ইতিহাস', 'Transaction patterns': 'লেনদেনের ধরন',
  'Voice Ledger': 'ভয়েস খাতা', 'Speak in Bangla or English': 'বাংলা বা ইংরেজিতে বলুন',
  'Preparing receipt…': 'রসিদ তৈরি হচ্ছে…', 'Confirm demo entry?': 'ডেমো এন্ট্রি নিশ্চিত করবেন?',
  'Keep editing': 'সম্পাদনা চালিয়ে যান', 'Partner Credit': 'পার্টনার ক্রেডিট', 'Sample insights': 'নমুনা বিশ্লেষণ',
  'Application details': 'আবেদনের বিবরণ', 'Sales Today': 'আজকের বিক্রয়', 'No sales have been recorded yet.': 'এখনও কোনো বিক্রয় যোগ করা হয়নি।',
  'Search customers': 'গ্রাহক খুঁজুন', 'Partial payment': 'আংশিক পেমেন্ট', 'Full payment': 'সম্পূর্ণ পেমেন্ট',
  'Approve': 'অনুমোদন', 'Reject': 'প্রত্যাখ্যান', 'Applicants': 'আবেদনকারী', 'Business profile': 'ব্যবসার প্রোফাইল',
  'Recent risk alerts': 'সাম্প্রতিক ঝুঁকি সতর্কতা', 'Financing readiness': 'অর্থায়নের প্রস্তুতি',
  'Sales vs. inventory': 'বিক্রয় বনাম মজুত', 'Peer benchmarking': 'সমজাতীয় ব্যবসার তুলনা',
  'Digital payment verification': 'ডিজিটাল পেমেন্ট যাচাই', 'Unverified': 'যাচাই হয়নি', 'Unavailable': 'পাওয়া যায়নি',
  'Verified': 'যাচাইকৃত', 'Needs review': 'পর্যালোচনা দরকার', 'Demo only': 'শুধু ডেমো',
  'Illustrative offers · subject to bank approval': 'উদাহরণমূলক অফার · ব্যাংকের অনুমোদন সাপেক্ষে',
});

type LanguageContextValue = { language: AppLanguage; setLanguage: (language: AppLanguage) => void; t: (text: string) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguageState] = useState<AppLanguage>('en');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY).then((value) => {
      if (active && (value === 'en' || value === 'bn')) setLanguageState(value);
    }).finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  const setLanguage = useCallback((value: AppLanguage) => {
    setLanguageState(value);
    void AsyncStorage.setItem(STORAGE_KEY, value);
  }, []);
  const t = useCallback((text: string) => language === 'bn' ? (bn[text] ?? text) : text, [language]);
  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  if (!ready) return null;
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used within LanguageProvider');
  return value;
}
