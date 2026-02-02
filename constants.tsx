
import React from 'react';
import { Video } from './types';

export const MOCK_VIDEOS: Video[] = [
  {
    id: 'ssc-phy-1',
    title: 'SSC Physics Chapter 1 | ভৌত রাশি ও পরিমাপ | পূর্ণাঙ্গ আলোচনা',
    thumbnail: 'https://images.unsplash.com/photo-1636466483764-4e4b5baaa7ae?q=80&w=640&h=360&auto=format&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    channelName: 'Salman Academy',
    channelAvatar: 'https://picsum.photos/seed/salman/100/100',
    views: '150K views',
    timestamp: '2 days ago',
    category: 'SSC Physics',
    description: 'এই ভিডিওতে আমরা এসএসসি পদার্থবিজ্ঞানের প্রথম অধ্যায় - ভৌত রাশি ও পরিমাপ নিয়ে বিস্তারিত আলোচনা করেছি। স্লাইড ক্যালিপার্স এবং স্ক্রু-গজের ব্যবহার হাতে-কলমে শেখানো হয়েছে।',
    tags: ['SSC', 'Physics', 'Bangla', 'Education']
  },
  {
    id: 'hsc-chem-1',
    title: 'HSC Chemistry 1st Paper | গুণগত রসায়ন | কোয়ান্টাম সংখ্যা',
    thumbnail: 'https://images.unsplash.com/photo-1603126010305-2f750c998ef4?q=80&w=640&h=360&auto=format&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    channelName: 'Salman Academy',
    channelAvatar: 'https://picsum.photos/seed/salman/100/100',
    views: '85K views',
    timestamp: '5 hours ago',
    category: 'HSC Chemistry',
    description: 'এইচএসসি রসায়ন প্রথম পত্রের অত্যন্ত গুরুত্বপূর্ণ টপিক কোয়ান্টাম সংখ্যা। প্রধান, সহকারী, চৌম্বক এবং স্পিন কোয়ান্টাম সংখ্যার আদ্যোপান্ত এই একটি ভিডিওতেই।',
    tags: ['HSC', 'Chemistry', 'Bangla', 'Quantum']
  },
  {
    id: 'ssc-math-1',
    title: 'SSC Higher Math | ত্রিকোণমিতি অধ্যায় ৮.১ | গাণিতিক সমস্যার সমাধান',
    thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4822edb?q=80&w=640&h=360&auto=format&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    channelName: 'Salman Academy',
    channelAvatar: 'https://picsum.photos/seed/salman/100/100',
    views: '210K views',
    timestamp: '1 week ago',
    category: 'SSC Math',
    description: 'উচ্চতর গণিত ত্রিকোণমিতি অনেকের কাছেই কঠিন মনে হয়। আজকের লেকচারে আমরা রেডিয়ান এবং ডিগ্রির সম্পর্ক এবং অনুশীলনী ৮.১ এর সব গুরুত্বপূর্ণ অংক সমাধান করেছি।',
    tags: ['SSC', 'Higher Math', 'Trigonometry']
  },
  {
    id: 'hsc-phy-2',
    title: 'HSC Physics 2nd Paper | স্থির তড়িৎ | কুলম্বের সূত্র ও তড়িৎ প্রাবল্য',
    thumbnail: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=640&h=360&auto=format&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    channelName: 'Salman Academy',
    channelAvatar: 'https://picsum.photos/seed/salman/100/100',
    views: '120K views',
    timestamp: '3 days ago',
    category: 'HSC Physics',
    description: 'স্থির তড়িৎ অধ্যায়ের বেসিক কনসেপ্ট ক্লিয়ার করার জন্য এই ভিডিওটি সেরা। তড়িৎ ক্ষেত্র এবং প্রাবল্য বের করার সহজ শর্টকাট টেকনিক দেখানো হয়েছে।',
    tags: ['HSC', 'Physics', 'Electricity']
  },
  {
    id: 'ssc-ict-1',
    title: 'SSC ICT Chapter 3 | সংখ্যা পদ্ধতি ও ডিজিটাল লজিক গেট',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=640&h=360&auto=format&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    channelName: 'Salman Academy',
    channelAvatar: 'https://picsum.photos/seed/salman/100/100',
    views: '95K views',
    timestamp: '4 days ago',
    category: 'ICT',
    description: 'আইসিটি নিয়ে চিন্তা? এই ভিডিওতে বাইনারি, অক্টাল, ডেসিমাল এবং হেক্সাডেসিমাল রূপান্তর পানির মত সহজ করে বোঝানো হয়েছে। সাথে আছে লজিক গেটের প্রাথমিক ধারণা।',
    tags: ['SSC', 'ICT', 'Number System']
  },
  {
    id: 'admission-1',
    title: 'Engineering Admission | Physics Mega Class | বুয়েট প্রস্তুতি',
    thumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=640&h=360&auto=format&fit=crop',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    channelName: 'Salman Academy',
    channelAvatar: 'https://picsum.photos/seed/salman/100/100',
    views: '300K views',
    timestamp: '1 month ago',
    category: 'Admission',
    description: 'ইঞ্জিনিয়ারিং ভর্তি পরীক্ষার জন্য গুরুত্বপূর্ণ কিছু গাণিতিক সমস্যা সমাধান। মেকানিক্স এবং থার্মোডাইনামিক্স এর জটিল সমস্যাগুলো সমাধানের সেরা টেকনিক।',
    tags: ['Admission', 'BUET', 'Engineering', 'Physics']
  }
];

export const Icons = {
  Home: () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
  ),
  Shorts: () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M10 14.65v-5.3L15 12l-5 2.65zm7.77-5.56L16.2 8.44l1.2-4.05c.3-.98-.21-2.02-1.14-2.32-.31-.1-.63-.11-.94-.05l-11.4 3.1a1.99 1.99 0 00-1.42 2.37c.05.3.16.6.32.86l1.57 2.57-1.2 4.05c-.3.98.21 2.02 1.14 2.32.31.1.63.11.94.05l11.4-3.1a1.99 1.99 0 001.42-2.37c-.05-.3-.16-.6-.32-.86z"/></svg>
  ),
  Subscriptions: () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.7 3.5c.3 0 .7.1 1 .3.3.2.5.5.6.8l.1.5v9.8c0 .3-.1.7-.3 1-.2.3-.5.5-.8.6l-.5.1H5.2c-.3 0-.7-.1-1-.3-.3-.2-.5-.5-.6-.8l-.1-.5V5.1c0-.3.1-.7.3-1 .2-.3.5-.5.8-.6l.5-.1h13.5zM4 17h16v2H4v-2zm0 3h16v2H4v-2zM15 9.5l-5-3v6l5-3z"/></svg>
  ),
  History: () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg>
  ),
  Search: () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
  ),
  Menu: () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
  ),
  Sparkles: () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9 12.25l1.5 1.5 4.5-4.5M3 12a9 9 0 1118 0 9 9 0 01-18 0z" stroke="currentColor" fill="none" strokeWidth="2"/><path d="M11 6l.5 1.5L13 8l-1.5.5L11 10l-.5-1.5L9 8l1.5-.5L11 6z"/></svg>
  ),
  Video: () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>
  )
};
