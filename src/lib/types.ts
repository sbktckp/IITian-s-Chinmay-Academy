export type Lesson = {
  id: string;
  slug: string;
  title: string;
  module: string;
  isPreview: boolean;
};

export type Course = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  /** Amount in paise, as Razorpay expects. */
  pricePaise: number;
  thumbnail: string;
  category: string;
  highlights: string[];
  isSample: boolean;
  lessons: Lesson[];
};

export type VideoProvider = "youtube" | "bunny" | "vdocipher" | "supabase";
export type LessonVideo = { provider: VideoProvider; assetId: string };

export type SessionUser = { id: string; email: string; name: string };

export type Lead = {
  source: "contact" | "demo";
  name: string;
  phone: string;
  email?: string;
  studentClass?: string;
  details?: Record<string, string>;
};

export type Order = {
  userId: string;
  courseId: string;
  amountPaise: number;
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  status: "created" | "paid";
  createdAt: string;
};
