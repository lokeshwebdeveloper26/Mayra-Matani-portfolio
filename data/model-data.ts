import type { ModelData } from "./types"

/**
 * ============================================================
 *  EDIT THIS FILE WHEN CREATING A NEW MODEL
 * ============================================================
 *
 * This is the single source of truth for everything about the
 * model shown on the site. No model information is hard-coded
 * inside components — change the values below and the entire
 * site updates.
 *
 * HOW TO REUSE THIS TEMPLATE FOR A NEW MODEL:
 *   1. Replace the text fields (name, title, bio, details...).
 *   2. Drop new images into /public and update the image paths.
 *   3. Update the gallery and videos arrays.
 *   4. Update the Instagram handle.
 *   5. Update company details in `data/company-data.ts`.
 *   6. Build & deploy.
 *
 * PRIVACY NOTE (junior models):
 *   Any field left as an empty string OR removed is automatically
 *   hidden from the UI. Only include information you are comfortable
 *   making public. Bookings always route through the company/agency,
 *   never directly to the model.
 */
export const modelData: ModelData = {
  name: "Mayraa Matani",
  title: "Junior Fashion & Commercial Model",
  profileImage: "/portfolio/profile.JPG",
  heroImage: "/portfolio/hero.jpg",

  intro:
    "A young and talented junior model with a passion for fashion, commercial shoots and creative campaigns.",

  bio: "Mayraa Matani is a confident young talent with a natural presence and an interest in fashion, commercial and lifestyle shoots. Available for professional projects through agency management.",

  availability: "Available for professional bookings — enquire via the agency",

  // Optional fields left blank are automatically hidden.
  details: {
    age: "6 years", 
    dateOfBirth: "03 March 2020",
    height: "3 f' 7 in",
    weight: "16.5 kg",
    Bust: "23 in",
    skinTone: "fair",
    hairColor: "Black",
    eyeColor: "Black",
    ShoeSize: "11 ",
    Hips: "23 in",
    Waist: "19 in",
    location: "Jabalpur, MP, India",
  },

  // Parent/guardian names are optional and often kept private.
  // Leave blank to hide them entirely.
  parents: {
    fatherName: "Mr. Vikesh Matani",
    motherName: "Miss Paridhi Matani",
  },

  // Instagram handle WITHOUT the @ (managed by parents/agency).
  instagram: "mayraoncam",

  ecommerce: [
  {
    name: "Flipkart aarom Girls Below Knee Casual Dress (Pink, Cap Sleeve)",
    url: "https://www.flipkart.com/product/p/itme?pid=KDEHQ7ST6YXHQGWT",
    description: "Shop featured products and collections.",
  },

  {
    name: "Flipkart Girls Midi Knee Length Casual Dress",
    url: "https://www.flipkart.com/cubby-girls-midi-knee-length-casual-dress/p/itm2511145509849?pid=KDEHQKAQJFX9HGZN",
    description: "Shop featured products and collections.  ",
  },
  
],

  /**
   * GALLERY — supports 10–20+ images across categories:
   * "Fashion" | "Commercial" | "Studio" | "Outdoor" | "Casual" | "Campaign"
   * Mark up to a couple of images as `featured: true` for the editorial layout.
   */
  gallery: [
     {
      src: "/portfolio/gallery-1.JPG",
      alt: "Mayraa Matani fashion portfolio",
      category: "Fashion",
      featured: true,
    },
    {
      src: "/portfolio/gallery-2.JPG",
      alt: "Mayraa Matani fashion portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-3.JPG",
      alt: "Mayraa Matani studio portrait",
      category: "Studio",
    },
    {
      src: "/portfolio/gallery-4.JPG",
      alt: "Mayraa Matani outdoor portrait",
      category: "Outdoor",
      featured: true,
    },
    {
      src: "/portfolio/gallery-5.JPG",
      alt: "Mayraa Matani commercial portfolio",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-6.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-7.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-8.JPG",
      alt: "Mayraa Matani campaign portrait",
      category: "Campaign",
    },
    {
      src: "/portfolio/gallery-9.JPG",
      alt: "Mayraa Matani editorial portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/hero.jpg",
      alt: "Mayraa Matani hero portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/profile.JPG",
      alt: "Mayraa Matani profile portrait",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-10.JPG",
      alt: "Mayraa Matani commercial portfolio",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-11.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-12.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-13.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-14.JPG",
      alt: "Mayraa Matani campaign portrait",
      category: "Campaign",
    },
    {
      src: "/portfolio/gallery-15.JPG",
      alt: "Mayraa Matani editorial portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-16.jpg",
      alt: "Mayraa Matani commercial portfolio",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-17.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-18.jpg",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-19.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-20.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-21.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-22.jpg",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-23.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-24.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-25.JPG",
      alt: "Mayraa Matani fashion portfolio",
      category: "Fashion",
      featured: true,
    },
    {
      src: "/portfolio/gallery-26.JPG",
      alt: "Mayraa Matani fashion portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-27.JPG",
      alt: "Mayraa Matani studio portrait",
      category: "Studio",
    },
    {
      src: "/portfolio/gallery-28.JPG",
      alt: "Mayraa Matani outdoor portrait",
      category: "Outdoor",
      featured: true,
    },
    {
      src: "/portfolio/gallery-29.JPG",
      alt: "Mayraa Matani commercial portfolio",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-30.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-31.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-32.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-33.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-34.JPG",
      alt: "Mayraa Matani campaign portrait",
      category: "Campaign",
    },
    {
      src: "/portfolio/gallery-35.JPG",
      alt: "Mayraa Matani editorial portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-36.JPG",
      alt: "Mayraa Matani commercial portfolio",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-37.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-38.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-39.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-40.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-41.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-42.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-43.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-44.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-45.JPG",
      alt: "Mayraa Matani fashion portfolio",
      category: "Fashion",
      featured: true,
    },
    {
      src: "/portfolio/gallery-46.JPG",
      alt: "Mayraa Matani fashion portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-47.JPG",
      alt: "Mayraa Matani studio portrait",
      category: "Studio",
    },
    {
      src: "/portfolio/gallery-48.JPG",
      alt: "Mayraa Matani outdoor portrait",
      category: "Outdoor",
      featured: true,
    },
    {
      src: "/portfolio/gallery-49.JPG",
      alt: "Mayraa Matani commercial portfolio",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-50.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-51.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-52.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-53.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-54.JPG",
      alt: "Mayraa Matani campaign portrait",
      category: "Campaign",
    },
    {
      src: "/portfolio/gallery-55.JPG",
      alt: "Mayraa Matani editorial portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-56.JPG",
      alt: "Mayraa Matani commercial portfolio",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-57.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-58.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-59.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-60.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-61.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-62.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-63.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-64.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-65.JPG",
      alt: "Mayraa Matani fashion portfolio",
      category: "Fashion",
      featured: true,
    },
    {
      src: "/portfolio/gallery-66.JPG",
      alt: "Mayraa Matani fashion portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-67.JPG",
      alt: "Mayraa Matani studio portrait",
      category: "Studio",
    },
    {
      src: "/portfolio/gallery-68.JPG",
      alt: "Mayraa Matani outdoor portrait",
      category: "Outdoor",
      featured: true,
    },
    {
      src: "/portfolio/gallery-69.JPG",
      alt: "Mayraa Matani commercial portfolio",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-70.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-71.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-72.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-73.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-74.JPG",
      alt: "Mayraa Matani campaign portrait",
      category: "Campaign",
    },
    {
      src: "/portfolio/gallery-75.JPG",
      alt: "Mayraa Matani editorial portrait",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-76.JPG",
      alt: "Mayraa Matani commercial portfolio",
      category: "Commercial",
    },
    {
      src: "/portfolio/gallery-77.JPG",
      alt: "Mayraa Matani lifestyle portrait",
      category: "Casual",
    },
    {
      src: "/portfolio/gallery-78.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-79.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-80.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-81.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    {
      src: "/portfolio/gallery-82.JPG",
      alt: "Mayraa Matani fashion look",
      category: "Fashion",
    },
    
  ],

  /**
   * VIDEOS / REELS
   * type: "mp4"   -> plays inline from a local or remote MP4 file
   * type: "embed" -> plays an external URL (YouTube/Vimeo) in the modal
   * Videos never autoplay with sound.
   */
  videos: [
  {
    title: "Mayraa Matani Model Shoot",
    category: "LIVE ADVERTISEMENT RECORDING FOOTAGE",
    thumbnail: "/portfolio/profile.JPG",
    src: "/portfolio/videos/Mayraa (1).mp4",
    type: "mp4",
  },
  {
    title: "Mayraa Matani Model Shoot",
    category: "RAW Video FOOTAGE",
    thumbnail: "/portfolio/profile.JPG",
    src: "/portfolio/videos/Mayraa.mp4",
    type: "mp4",
  },
],

   
/**{
    name: "Flipkart",
    description: "Featured e-commerce and commercial work.",
    url: "https://www.flipkart.com/",
  },
  {
    name: "Amazon",
    description: "Commercial and e-commerce collaboration.",
    url: "https://www.amazon.in/",
  },*/
  
  
}
