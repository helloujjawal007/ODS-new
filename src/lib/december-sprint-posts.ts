import type { BlogPost } from "./blog-data";
import { DEC_POSTS_MON_WED } from "./dec-posts-mon-wed";
import { DEC_POSTS_THU_FRI } from "./dec-posts-thu-fri";
import { DEC_POSTS_SAT_SUN } from "./dec-posts-sat-sun";

export const DECEMBER_2026_BLOG_POSTS: BlogPost[] = [
  ...DEC_POSTS_MON_WED,
  ...DEC_POSTS_THU_FRI,
  ...DEC_POSTS_SAT_SUN
];
