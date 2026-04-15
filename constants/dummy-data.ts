export type User = {
  id: string;
  name: string;
  username: string;
  bio: string;
  avatarColor: string;
  initials: string;
  trustScore: number;
  completedGigs: number;
  skills: string[];
};

export type Post = {
  id: string;
  userId: string;
  text: string;
  timeAgo: string;
  likes: number;
  comments: number;
  shares: number;
  hasImage: boolean;
  hasVideo: boolean;
  imageColor?: string;
};

export type Gig = {
  id: string;
  userId: string;
  title: string;
  category: string;
  pay: string;
  distance: string;
  isUrgent: boolean;
  isRequest: boolean;
  description: string;
};

export type Chat = {
  id: string;
  userId: string;
  lastMessage: string;
  timeAgo: string;
  unread: number;
  isGigChat: boolean;
  gigTitle?: string;
};

export type NotificationType =
  | 'gig_request'
  | 'gig_response'
  | 'like'
  | 'comment'
  | 'follow'
  | 'system';

export type Notification = {
  id: string;
  type: NotificationType;
  text: string;
  timeAgo: string;
  userId?: string;
  isHighPriority: boolean;
};

export type Experience = {
  id: string;
  title: string;
  company: string;
  duration: string;
};

export type Review = {
  id: string;
  userId: string;
  rating: number;
  text: string;
  timeAgo: string;
};

export const USERS: User[] = [
  {
    id: 'u1',
    name: 'Zandile Ramatetse',
    username: 'zandiii007',
    bio: 'Freelance electrician & weekend musician. Always hustling, always building.',
    avatarColor: '#FABA00',
    initials: 'ZR',
    trustScore: 87,
    completedGigs: 142,
    skills: ['Electrical', 'Wiring', 'Solar', 'Smart Home', 'Lighting'],
  },
  {
    id: 'u2',
    name: 'Amara Osei',
    username: 'amaraosei',
    bio: 'Landscape designer & yard work specialist. Green thumbs only.',
    avatarColor: '#6D9773',
    initials: 'AO',
    trustScore: 94,
    completedGigs: 218,
    skills: ['Landscaping', 'Yard Work', 'Tree Trimming', 'Garden Design'],
  },
  {
    id: 'u3',
    name: 'Marcus Chen',
    username: 'marcusfix',
    bio: 'Master mechanic with 12 years of experience. I fix what others give up on.',
    avatarColor: '#B46617',
    initials: 'MC',
    trustScore: 72,
    completedGigs: 89,
    skills: ['Auto Repair', 'Diagnostics', 'Welding', 'Bodywork'],
  },
  {
    id: 'u4',
    name: 'Priya Sharma',
    username: 'priyateaches',
    bio: 'Math & science tutor. PhD candidate. Making complex topics simple.',
    avatarColor: '#9B59B6',
    initials: 'PS',
    trustScore: 98,
    completedGigs: 305,
    skills: ['Math', 'Physics', 'Chemistry', 'SAT Prep', 'Coding'],
  },
  {
    id: 'u5',
    name: 'DeShawn Miller',
    username: 'deshawnplumbs',
    bio: 'Licensed plumber. Fast, reliable, fair pricing. No job too small.',
    avatarColor: '#3B82F6',
    initials: 'DM',
    trustScore: 81,
    completedGigs: 176,
    skills: ['Plumbing', 'Pipe Fitting', 'Drain Cleaning', 'Water Heaters'],
  },
  {
    id: 'u6',
    name: 'Sofia Reyes',
    username: 'sofiabuilds',
    bio: 'General contractor & handywoman. Your home is my priority.',
    avatarColor: '#EC4899',
    initials: 'SR',
    trustScore: 76,
    completedGigs: 134,
    skills: ['Carpentry', 'Painting', 'Tiling', 'Drywall', 'Flooring'],
  },
  {
    id: 'u7',
    name: 'Kofi Boateng',
    username: 'kofitech',
    bio: 'IT specialist & network engineer. Your tech headaches solved quickly.',
    avatarColor: '#14B8A6',
    initials: 'KB',
    trustScore: 89,
    completedGigs: 201,
    skills: ['Networking', 'PC Repair', 'Smart Devices', 'Cybersecurity'],
  },
  {
    id: 'u8',
    name: 'Lily Zhang',
    username: 'lilydesigns',
    bio: 'Interior designer & home stager. Transforming spaces, elevating lives.',
    avatarColor: '#F97316',
    initials: 'LZ',
    trustScore: 91,
    completedGigs: 67,
    skills: ['Interior Design', 'Staging', 'Color Consulting', 'Furniture Assembly'],
  },
  {
    id: 'u9',
    name: 'Tobias Wolf',
    username: 'tobwolf',
    bio: 'Moving & heavy lifting specialist. 5-star rated. Zero scratches guaranteed.',
    avatarColor: '#8B5CF6',
    initials: 'TW',
    trustScore: 83,
    completedGigs: 98,
    skills: ['Moving', 'Hauling', 'Furniture Assembly', 'Junk Removal'],
  },
  {
    id: 'u10',
    name: 'Nadia Hassan',
    username: 'nadiacooks',
    bio: 'Private chef & catering specialist. Farm to table, every time.',
    avatarColor: '#EF4444',
    initials: 'NH',
    trustScore: 95,
    completedGigs: 152,
    skills: ['Cooking', 'Catering', 'Meal Prep', 'Dietary Planning'],
  },
];

export const CURRENT_USER = USERS[0];

export const POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    text: 'Just finished wiring a full smart home system in Riverside. 12 hours straight but the client was absolutely blown away. This is why I do what I do 🔌⚡',
    timeAgo: '2m',
    likes: 47,
    comments: 12,
    shares: 3,
    hasImage: true,
    hasVideo: false,
    imageColor: '#1E6B52',
  },
  {
    id: 'p2',
    userId: 'u2',
    text: 'Spring is HERE and your yard doesn\'t have to be a jungle. Booking for April now — slots filling fast!',
    timeAgo: '15m',
    likes: 89,
    comments: 23,
    shares: 14,
    hasImage: true,
    hasVideo: false,
    imageColor: '#6D9773',
  },
  {
    id: 'p3',
    userId: 'u4',
    text: 'Student went from failing to an A- in calc in just 3 weeks. Method matters. DM me if your kid is struggling.',
    timeAgo: '1h',
    likes: 134,
    comments: 45,
    shares: 67,
    hasImage: false,
    hasVideo: false,
  },
  {
    id: 'p4',
    userId: 'u3',
    text: 'Pro tip: if your car is making a high-pitched squeal when braking, don\'t wait. That\'s your brake pads telling you they\'re done. Cost of ignoring: $800+. Cost of fixing now: ~$150.',
    timeAgo: '2h',
    likes: 212,
    comments: 78,
    shares: 189,
    hasImage: false,
    hasVideo: false,
  },
  {
    id: 'p5',
    userId: 'u7',
    text: 'New router setup + mesh network for a home office client. Went from 20Mbps in their office to 380Mbps. Same ISP. Different setup. Knowledge is power 📶',
    timeAgo: '3h',
    likes: 56,
    comments: 19,
    shares: 8,
    hasImage: true,
    hasVideo: false,
    imageColor: '#14B8A6',
  },
  {
    id: 'p6',
    userId: 'u5',
    text: 'Burst pipe at 2am? I\'m on it. 24/7 emergency plumbing — because disasters don\'t wait for business hours.',
    timeAgo: '4h',
    likes: 78,
    comments: 31,
    shares: 22,
    hasImage: false,
    hasVideo: false,
  },
  {
    id: 'p7',
    userId: 'u8',
    text: 'Before & after of a living room transformation. Same furniture, completely different vibe. Staging is everything.',
    timeAgo: '5h',
    likes: 342,
    comments: 91,
    shares: 47,
    hasImage: true,
    hasVideo: false,
    imageColor: '#B46617',
  },
  {
    id: 'p8',
    userId: 'u6',
    text: 'Finished a deck build in 2 days that another contractor said would take 2 weeks. Proper planning beats slow execution every time.',
    timeAgo: '6h',
    likes: 167,
    comments: 44,
    shares: 29,
    hasImage: true,
    hasVideo: false,
    imageColor: '#134D3C',
  },
  {
    id: 'pv1',
    userId: 'u1',
    text: 'Watch me install a 200A electrical panel from scratch — start to finish in 60 seconds 🔥',
    timeAgo: '8h',
    likes: 891,
    comments: 234,
    shares: 112,
    hasImage: false,
    hasVideo: true,
    imageColor: '#0C3B2E',
  },
  {
    id: 'pv2',
    userId: 'u2',
    text: 'How to turn a dead lawn into paradise in one weekend. Watch the full process!',
    timeAgo: '1d',
    likes: 1204,
    comments: 389,
    shares: 445,
    hasImage: false,
    hasVideo: true,
    imageColor: '#6D9773',
  },
  {
    id: 'pv3',
    userId: 'u3',
    text: 'Engine rebuild timelapse — 8 hours compressed to 90 seconds. This is craftsmanship.',
    timeAgo: '2d',
    likes: 2341,
    comments: 567,
    shares: 891,
    hasImage: false,
    hasVideo: true,
    imageColor: '#B46617',
  },
  {
    id: 'p9',
    userId: 'u9',
    text: 'Moved a 3-bedroom house in 4 hours today. New record. The team is operating at peak performance 💪',
    timeAgo: '1d',
    likes: 89,
    comments: 12,
    shares: 5,
    hasImage: false,
    hasVideo: false,
  },
  {
    id: 'p10',
    userId: 'u10',
    text: 'Private dinner party for 20 guests — 4-course meal, plated perfectly. The look on their faces when the dessert came out was everything.',
    timeAgo: '2d',
    likes: 278,
    comments: 56,
    shares: 34,
    hasImage: true,
    hasVideo: false,
    imageColor: '#EF4444',
  },
];

export const GIGS: Gig[] = [
  {
    id: 'g1',
    userId: 'u5',
    title: 'Leaking kitchen faucet — ASAP',
    category: 'Plumber',
    pay: '$80–$120',
    distance: '0.4 mi',
    isUrgent: true,
    isRequest: true,
    description: 'Hot water tap dripping constantly, water pooling under sink.',
  },
  {
    id: 'g2',
    userId: 'u2',
    title: 'Full lawn mow & edge — large yard',
    category: 'Yard Work',
    pay: '$60',
    distance: '1.2 mi',
    isUrgent: false,
    isRequest: false,
    description: 'Approx 0.3 acres. Includes edging, blowing clippings.',
  },
  {
    id: 'g3',
    userId: 'u3',
    title: 'Car won\'t start — diagnostics needed',
    category: 'Mechanic',
    pay: '$50–$200',
    distance: '2.1 mi',
    isUrgent: true,
    isRequest: true,
    description: '2018 Honda Accord. Clicks when turning key. Possible battery or starter.',
  },
  {
    id: 'g4',
    userId: 'u1',
    title: 'Ceiling fan installation (3 rooms)',
    category: 'Electrician',
    pay: '$150',
    distance: '0.8 mi',
    isUrgent: false,
    isRequest: false,
    description: 'Fans provided. Need wiring + mounting. Existing fixtures in place.',
  },
  {
    id: 'g5',
    userId: 'u4',
    title: 'SAT Math tutoring — 2 sessions/week',
    category: 'Tutoring',
    pay: '$45/hr',
    distance: '3.0 mi',
    isUrgent: false,
    isRequest: true,
    description: 'Daughter needs help with algebra and geometry. Test in 6 weeks.',
  },
  {
    id: 'g6',
    userId: 'u6',
    title: 'Bathroom tile regrout',
    category: 'Odd Jobs',
    pay: '$200–$350',
    distance: '1.7 mi',
    isUrgent: false,
    isRequest: false,
    description: 'Full shower surround, approx 80 sq ft. Mold removal included.',
  },
  {
    id: 'g7',
    userId: 'u2',
    title: 'Tree trimming — 3 large oaks',
    category: 'Yard Work',
    pay: '$300',
    distance: '2.4 mi',
    isUrgent: true,
    isRequest: false,
    description: 'Overgrown branches near power lines. Safety concern.',
  },
  {
    id: 'g8',
    userId: 'u5',
    title: 'Water heater replacement',
    category: 'Plumber',
    pay: '$400–$600',
    distance: '1.1 mi',
    isUrgent: false,
    isRequest: true,
    description: 'Old tank unit. Want to upgrade to tankless. Need supply & install.',
  },
  {
    id: 'g9',
    userId: 'u3',
    title: 'Brake pad & rotor replacement',
    category: 'Mechanic',
    pay: '$180',
    distance: '0.6 mi',
    isUrgent: false,
    isRequest: false,
    description: 'Front axle only. Parts included. Mobile preferred.',
  },
  {
    id: 'g10',
    userId: 'u7',
    title: 'Home network setup & WiFi optimization',
    category: 'Odd Jobs',
    pay: '$100',
    distance: '4.2 mi',
    isUrgent: false,
    isRequest: true,
    description: 'Dead zones throughout house. Need mesh setup recommendation + install.',
  },
];

export const CHATS: Chat[] = [
  {
    id: 'c1',
    userId: 'u5',
    lastMessage: 'I can be there by 3pm, does that work?',
    timeAgo: '2m',
    unread: 3,
    isGigChat: true,
    gigTitle: 'Leaking kitchen faucet',
  },
  {
    id: 'c2',
    userId: 'u2',
    lastMessage: 'Great! I\'ll bring all my own equipment',
    timeAgo: '18m',
    unread: 1,
    isGigChat: true,
    gigTitle: 'Full lawn mow & edge',
  },
  {
    id: 'c3',
    userId: 'u4',
    lastMessage: 'She improved a full letter grade in just 2 sessions!',
    timeAgo: '1h',
    unread: 0,
    isGigChat: true,
    gigTitle: 'SAT Math tutoring',
  },
  {
    id: 'c4',
    userId: 'u7',
    lastMessage: 'Sent you the network diagram, let me know if you have questions',
    timeAgo: '3h',
    unread: 0,
    isGigChat: false,
  },
  {
    id: 'c5',
    userId: 'u8',
    lastMessage: 'Love the before/after you posted! Any tips for small apartments?',
    timeAgo: '5h',
    unread: 0,
    isGigChat: false,
  },
  {
    id: 'c6',
    userId: 'u10',
    lastMessage: 'Menu is finalized. See you Saturday at 6!',
    timeAgo: '1d',
    unread: 0,
    isGigChat: true,
    gigTitle: 'Private dinner catering',
  },
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'gig_request',
    text: 'Marcus Chen applied to your "Ceiling fan installation" gig — respond within 2 hours to secure him',
    timeAgo: '5m',
    userId: 'u3',
    isHighPriority: true,
  },
  {
    id: 'n2',
    type: 'gig_response',
    text: 'DeShawn Miller accepted your gig request for "Leaking kitchen faucet" — he\'s on his way!',
    timeAgo: '12m',
    userId: 'u5',
    isHighPriority: true,
  },
  {
    id: 'n3',
    type: 'gig_request',
    text: 'Amara Osei applied to your "Tree trimming" gig — 94 trust score, 218 completed gigs',
    timeAgo: '34m',
    userId: 'u2',
    isHighPriority: true,
  },
  {
    id: 'n4',
    type: 'gig_response',
    text: 'Your gig request for "SAT Math tutoring" has 4 new applicants — review them now',
    timeAgo: '1h',
    isHighPriority: true,
  },
  {
    id: 'n5',
    type: 'like',
    text: 'Priya Sharma and 23 others liked your post about the smart home installation',
    timeAgo: '2h',
    userId: 'u4',
    isHighPriority: false,
  },
  {
    id: 'n6',
    type: 'follow',
    text: 'Kofi Boateng started following you',
    timeAgo: '3h',
    userId: 'u7',
    isHighPriority: false,
  },
  {
    id: 'n7',
    type: 'comment',
    text: 'Sofia Reyes commented: "That wiring job is insane! How long did the conduit run take?"',
    timeAgo: '4h',
    userId: 'u6',
    isHighPriority: false,
  },
  {
    id: 'n8',
    type: 'system',
    text: 'Your Trust Index increased to 87 — you\'re now in the "Highly Trusted" tier 🏆',
    timeAgo: '5h',
    isHighPriority: false,
  },
  {
    id: 'n9',
    type: 'like',
    text: 'Your electrical panel installation video hit 800+ likes!',
    timeAgo: '6h',
    isHighPriority: false,
  },
  {
    id: 'n10',
    type: 'follow',
    text: 'Tobias Wolf and 5 others started following you this week',
    timeAgo: '1d',
    isHighPriority: false,
  },
  {
    id: 'n11',
    type: 'system',
    text: 'New gigs matching your skills posted near you — 3 Electrician gigs within 2 miles',
    timeAgo: '1d',
    isHighPriority: false,
  },
  {
    id: 'n12',
    type: 'comment',
    text: 'Marcus Chen replied to your comment: "Agreed, mobile diagnostics is the future"',
    timeAgo: '2d',
    userId: 'u3',
    isHighPriority: false,
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'e1',
    title: 'Senior Electrician',
    company: 'Voltage Pro Services',
    duration: '2019 – Present',
  },
  {
    id: 'e2',
    title: 'Journeyman Electrician',
    company: 'City Electric Co.',
    duration: '2016 – 2019',
  },
  {
    id: 'e3',
    title: 'Apprentice Electrician',
    company: 'Metro Wiring LLC',
    duration: '2014 – 2016',
  },
  {
    id: 'e4',
    title: 'Electrical Assistant',
    company: 'Sunrise Construction',
    duration: '2012 – 2014',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: 'u4',
    rating: 5,
    text: 'Jordan did an exceptional job on our whole-home rewiring. On time, clean, professional. Already booked him for the garage.',
    timeAgo: '1 week ago',
  },
  {
    id: 'r2',
    userId: 'u2',
    rating: 5,
    text: 'Installed 3 ceiling fans in an hour. Super efficient and tidy. Would 100% recommend!',
    timeAgo: '2 weeks ago',
  },
  {
    id: 'r3',
    userId: 'u8',
    rating: 4,
    text: 'Great work on the smart lighting. Took a bit longer than quoted but the quality was excellent.',
    timeAgo: '1 month ago',
  },
  {
    id: 'r4',
    userId: 'u9',
    rating: 5,
    text: 'Fixed our electrical panel that 2 other electricians gave up on. Genius level work.',
    timeAgo: '1 month ago',
  },
  {
    id: 'r5',
    userId: 'u6',
    rating: 5,
    text: 'Solar installation was flawless. 40% reduction in our electricity bill first month!',
    timeAgo: '2 months ago',
  },
  {
    id: 'r6',
    userId: 'u10',
    rating: 4,
    text: 'Good communication throughout. Minor issue with one switch but he came back same day to fix it.',
    timeAgo: '3 months ago',
  },
];

export const GIG_CATEGORIES = [
  'Yard Work',
  'Mechanic',
  'Electrician',
  'Plumber',
  'Tutoring',
  'Odd Jobs',
] as const;

export type GigCategory = (typeof GIG_CATEGORIES)[number];

export const CATEGORY_COLORS: Record<string, string> = {
  'Yard Work': '#6D9773',
  Mechanic: '#B46617',
  Electrician: '#FFBA00',
  Plumber: '#3B82F6',
  Tutoring: '#9B59B6',
  'Odd Jobs': '#14B8A6',
};
