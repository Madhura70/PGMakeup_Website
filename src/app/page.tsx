"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { 
  Instagram, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  Play, 
  Check, 
  X, 
  ChevronDown, 
  MessageCircle,
  Clock,
  Sparkles,
  Award,
  Volume2,
  VolumeX
} from "lucide-react";
import { siteConfig } from "@/config/site-config";
import { siteContent } from "@/config/site-content";
import { scrapedProfile, scrapedPosts, ScrapedPost } from "@/config/scraped-data";

// Custom Image Reveal Component (editorial slide reveal on scroll)
function RevealImage({ 
  src, 
  alt, 
  className = "", 
  sizes, 
  priority = false 
}: { 
  src: string; 
  alt: string; 
  className?: string; 
  sizes?: string; 
  priority?: boolean; 
}) {
  return (
    <div className={`relative overflow-hidden group ${className}`}>
      {/* Gold panel reveal overlay */}
      <motion.div
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: 0 }}
        className="absolute inset-0 bg-[#D4BC96] z-20"
      />
      {/* Dark sweep backdrop */}
      <motion.div
        initial={{ opacity: 1 }}
        whileInView={{ opacity: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute inset-0 bg-[#0A0908] z-10"
      />
      {/* Subtle bottom shadow gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/50 via-transparent to-transparent opacity-60 z-10 pointer-events-none"></div>
      
      <motion.div
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full relative"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
      </motion.div>
    </div>
  );
}

// Custom Section Title Component with expanding underline on scroll
function SectionTitle({ 
  subtitle, 
  title, 
  align = "left" 
}: { 
  subtitle: string; 
  title: string; 
  align?: "left" | "center"; 
}) {
  const isCenter = align === "center";
  return (
    <div className={`space-y-3 ${isCenter ? "text-center max-w-2xl mx-auto mb-16" : "mb-12"}`}>
      <motion.p 
        initial={{ opacity: 0, letterSpacing: "0.1em" }}
        whileInView={{ opacity: 1, letterSpacing: isCenter ? "0.25em" : "0.2em" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-xs uppercase tracking-widest text-[#D4BC96] font-semibold"
      >
        {subtitle}
      </motion.p>
      <div className={`relative overflow-hidden inline-block pb-3 ${isCenter ? "px-6" : "pr-6"}`}>
        <motion.h2 
          initial={{ y: 25, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="font-serif text-3xl md:text-4xl text-[#F5F2EB] tracking-tight"
        >
          {title}
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeInOut" }}
          style={{ originX: isCenter ? 0.5 : 0 }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4BC96] to-transparent"
        />
      </div>
    </div>
  );
}

// Variants for staggered hover card reveal details
const cardHoverVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { 
      duration: 0.3,
      staggerChildren: 0.08,
      delayChildren: 0.05
    } 
  }
} as const;

const overlayItemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.4, ease: "easeOut" } 
  }
} as const;

// Custom Portfolio Item with hover video playback
function PortfolioItem({ post, onClick }: { post: ScrapedPost; onClick: () => void }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isHovered) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [isHovered]);

  const getCleanCaption = (caption: string) => {
    if (!caption) return "";
    return caption.split("\n")[0] || caption;
  };

  return (
    <motion.div
      layout
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ y: -6 }}
      className="group relative aspect-square bg-[#12110F] border border-[#24221E]/60 rounded-sm overflow-hidden cursor-pointer shadow-lg transition-all duration-300"
    >
      {post.type === "Video" && post.videoUrl ? (
        <div className="w-full h-full relative">
          <video
            ref={videoRef}
            src={post.videoUrl}
            poster={post.displayUrl || undefined}
            muted
            loop
            playsInline
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          {/* Subtle overlay helper */}
          <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors z-10"></div>
          
          {/* Reel Play Badge */}
          <div className="absolute top-3 right-3 z-20 h-8 w-8 rounded-full bg-[#0A0908]/60 flex items-center justify-center border border-[#F5F2EB]/20 text-[#F5F2EB] transition-all duration-300 group-hover:bg-[#D4BC96] group-hover:text-[#0A0908] group-hover:scale-105">
            <Play className="h-3.5 w-3.5 fill-current" />
          </div>
        </div>
      ) : (
        <div className="w-full h-full relative">
          <Image
            src={post.displayUrl || "/photos/profile_pic.jpg"}
            alt={post.caption ? getCleanCaption(post.caption) : "Makeup transformation work"}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </div>
      )}

      {/* Luxury Hover Overlay details */}
      <motion.div 
        variants={cardHoverVariants}
        initial="hidden"
        animate={isHovered ? "visible" : "hidden"}
        className="absolute inset-0 bg-[#0A0908]/92 z-20 flex flex-col justify-between p-4 md:p-6 text-left border border-[#D4BC96]/20"
      >
        <motion.div 
          variants={overlayItemVariants}
          className="text-xs uppercase tracking-widest text-[#D4BC96] font-semibold"
        >
          {post.type === "Video" ? "Reel Video" : "Transformation"}
        </motion.div>
        
        <motion.p 
          variants={overlayItemVariants}
          className="text-xs md:text-sm text-[#F5F2EB]/95 font-light line-clamp-3 leading-relaxed"
        >
          {post.caption ? getCleanCaption(post.caption) : "No description provided."}
        </motion.p>
        
        <motion.div 
          variants={overlayItemVariants}
          className="flex items-center justify-between text-xs text-[#F5F2EB]/50 pt-2 border-t border-[#24221E]/60"
        >
          <span className="flex items-center gap-1.5">
            <Instagram className="h-3.5 w-3.5 text-[#D4BC96]" /> {post.likesCount}
          </span>
          {post.locationName && (
            <span className="truncate max-w-[120px]">{post.locationName}</span>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  // UI States
  const [activeTab, setActiveTab] = useState<"all" | "images" | "videos">("all");
  const [selectedPost, setSelectedPost] = useState<ScrapedPost | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Spotlight follow effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const springConfig = { damping: 45, stiffness: 180, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);
  const spotlightBg = useMotionTemplate`radial-gradient(550px circle at ${cursorX}px ${cursorY}px, rgba(212, 188, 150, 0.08), transparent 80%)`;

  // Filter out any non-makeup/resin posts
  const cleanPosts = scrapedPosts.filter(post => !post.caption.toLowerCase().includes("resin"));

  // Dynamic high-resolution hero photo (search for first standard photo post instead of tiny profile pic)
  const heroImage = siteConfig.heroImagePath 
    || cleanPosts.find(p => p.type === "Image" || p.type === "Sidecar")?.displayUrl 
    || scrapedProfile.profilePicUrl 
    || "/photos/profile_pic.jpg";

  // Filter posts
  const filteredPosts = cleanPosts.filter(post => {
    if (activeTab === "all") return true;
    if (activeTab === "images") return post.type !== "Video";
    if (activeTab === "videos") return post.type === "Video";
    return true;
  });

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  // Animation variants with premium cubic bezier easing
  const fadeInUp = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  } as const;

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  } as const;

  const glowVariants: any = {
    animate: {
      scale: [1, 1.12, 0.95, 1.05, 1],
      x: [0, 20, -20, 10, 0],
      y: [0, -10, 15, -15, 0],
      opacity: [0.12, 0.2, 0.1, 0.18, 0.12],
      transition: {
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0908] text-[#F5F2EB] font-sans selection:bg-[#D4BC96] selection:text-[#0A0908] overflow-x-hidden">
      
      {/* Interactive mouse-following gold spotlight aura (desktop only) */}
      <motion.div 
        className="pointer-events-none fixed inset-0 z-30 hidden lg:block"
        style={{ background: spotlightBg }}
      />

      {/* Decorative ambient background glows */}
      <motion.div 
        variants={glowVariants}
        animate="animate"
        className="fixed top-1/4 left-1/4 -z-10 h-[600px] w-[600px] rounded-full bg-[#D4BC96]/5 blur-[160px] pointer-events-none"
      />
      <motion.div 
        variants={glowVariants}
        animate="animate"
        className="fixed bottom-1/4 right-1/4 -z-10 h-[600px] w-[600px] rounded-full bg-[#A48B69]/3 blur-[160px] pointer-events-none"
      />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[#24221E]/60 bg-[#0A0908]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 h-24">
          
          {/* Custom Designed Typography Logo with hover scale */}
          <motion.a 
            href="#" 
            whileHover={{ scale: 1.01 }}
            className="group flex items-center gap-3.5"
          >
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative h-12 w-12 md:h-14 md:w-14 rounded-full overflow-hidden border border-[#D4BC96]/30 group-hover:border-[#D4BC96] transition-all duration-550"
            >
              <Image 
                src="/photos/logo.jpg" 
                alt="Priyanka Ghule Makeup Studio Logo" 
                fill
                sizes="56px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-6"
              />
            </motion.div>
            <div className="flex flex-col items-start leading-tight">
              <span className="font-serif text-lg md:text-xl tracking-[0.16em] text-[#F5F2EB] font-bold group-hover:text-[#D4BC96] transition-colors">
                PRIYANKA GHULE
              </span>
              <span className="text-[8px] tracking-[0.32em] text-[#D4BC96] uppercase font-light -mt-0.5 group-hover:text-[#F5F2EB] transition-colors">
                MAKEUP STUDIO
              </span>
            </div>
          </motion.a>
          
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-[#F5F2EB]/80 font-semibold">
            {["about", "portfolio", "services", "faq", "booking"].map((item) => (
              <a 
                key={item} 
                href={`#${item}`} 
                className="relative hover:text-[#D4BC96] transition-colors py-2 group/link"
              >
                {item}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#D4BC96] transition-all duration-350 ease-out group-hover/link:w-full"></span>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <motion.a 
              href={siteConfig.whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 0 15px rgba(212, 188, 150, 0.3)"
              }}
              whileTap={{ scale: 0.98 }}
              className="relative overflow-hidden inline-flex items-center justify-center border border-[#D4BC96] px-6 py-2.5 text-xs uppercase tracking-widest font-semibold text-[#D4BC96] hover:text-[#0A0908] transition-all duration-300 rounded-sm shadow-md group/btn z-10"
            >
              <span className="absolute inset-0 bg-[#D4BC96] -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500 ease-[0.16,1,0.3,1] -z-10"></span>
              <span className="z-10">Book Now</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#F5F2EB] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : (
              <div className="space-y-1.5">
                <span className="block h-0.5 w-6 bg-[#F5F2EB]"></span>
                <span className="block h-0.5 w-6 bg-[#F5F2EB]"></span>
                <span className="block h-0.5 w-4 bg-[#F5F2EB] ml-2"></span>
              </div>
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-[#24221E] bg-[#0A0908] overflow-hidden"
            >
              <div className="flex flex-col gap-6 px-6 py-8 text-center uppercase tracking-widest text-sm">
                {["about", "portfolio", "services", "faq", "booking"].map((item) => (
                  <a 
                    key={item}
                    href={`#${item}`} 
                    onClick={() => setMobileMenuOpen(false)}
                    className="hover:text-[#D4BC96] transition-colors py-2"
                  >
                    {item}
                  </a>
                ))}
                <a 
                  href={siteConfig.whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block border border-[#D4BC96] py-3 text-xs uppercase tracking-widest font-semibold text-[#D4BC96] hover:bg-[#D4BC96] hover:text-[#0A0908] transition-colors rounded-sm"
                >
                  Book Appointment
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section with animated entry */}
      <section className="relative min-h-[calc(100vh-96px)] flex items-center justify-center py-20 px-6 overflow-hidden">
        <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 md:space-y-8"
          >
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3 py-1 bg-[#24221E] text-xs uppercase tracking-widest text-[#D4BC96] w-fit rounded-sm font-semibold"
            >
              <Sparkles className="h-3 w-3" /> Bridal & Hair Artistry
            </motion.div>
            
            {/* Elegant cropped text reveal */}
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.08,
                    delayChildren: 0.1,
                  }
                }
              }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F5F2EB] leading-[1.25] tracking-tight"
            >
              <span className="block overflow-hidden pb-1">
                {"Artistry that highlights".split(" ").map((word, idx) => (
                  <motion.span
                    key={idx}
                    variants={{
                      hidden: { y: "100%", opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="inline-block mr-3"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="block overflow-hidden py-1">
                {"your natural elegance.".split(" ").map((word, idx) => (
                  <motion.span
                    key={idx}
                    variants={{
                      hidden: { y: "100%", opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="inline-block mr-3 gold-gradient italic font-normal"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-base md:text-lg text-[#F5F2EB]/70 max-w-xl font-light leading-relaxed"
            >
              Based in Pune, Priyanka Ghule creates exquisite, luminous bridal makeovers and signature hair designs. Booking inquiries are open for the 2026 wedding season.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-6"
            >
              <motion.a 
                href="#booking"
                whileHover={{ 
                  scale: 1.02, 
                  boxShadow: "0 0 25px rgba(212, 188, 150, 0.35)" 
                }}
                whileTap={{ scale: 0.98 }}
                className="relative overflow-hidden inline-flex items-center gap-3 bg-[#D4BC96] text-[#0A0908] px-8 py-4 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all duration-500 group/btn"
              >
                {/* Diagonal Shine Effect */}
                <span className="absolute inset-0 w-1/2 h-full bg-white/25 transform -skew-x-25 -translate-x-full group-hover/btn:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none"></span>
                <span>Book Appointment</span> 
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
              </motion.a>
              <a 
                href="#portfolio"
                className="text-xs uppercase tracking-widest font-semibold text-[#F5F2EB] hover:text-[#D4BC96] transition-colors duration-300 py-2 border-b border-transparent hover:border-[#D4BC96]"
              >
                View Portfolio
              </a>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div 
              variants={fadeInUp}
              className="pt-8 border-t border-[#24221E] grid grid-cols-3 gap-6 max-w-md"
            >
              <div>
                <p className="font-serif text-2xl md:text-3xl text-[#D4BC96]">{scrapedProfile.followersCount}+</p>
                <p className="text-xs uppercase tracking-widest text-[#F5F2EB]/50 mt-1">Followers</p>
              </div>
              <div>
                <p className="font-serif text-2xl md:text-3xl text-[#D4BC96]">{scrapedProfile.postsCount}+</p>
                <p className="text-xs uppercase tracking-widest text-[#F5F2EB]/50 mt-1">Works Shared</p>
              </div>
              <div>
                <p className="font-serif text-2xl md:text-3xl text-[#D4BC96]">Pune</p>
                <p className="text-xs uppercase tracking-widest text-[#F5F2EB]/50 mt-1">Location</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Portrait Image Column - Editorial Reveal */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <RevealImage
              src={heroImage}
              alt="Priyanka Ghule Makeup Studio Portfolio Cover"
              className="w-full max-w-[400px] aspect-[4/5] rounded-sm border border-[#24221E] shadow-2xl"
              priority={true}
              sizes="(max-width: 768px) 100vw, 400px"
            />
          </div>

        </div>
      </section>

      {/* About/Bio Section with scroll animations */}
      <section id="about" className="py-28 border-y border-[#24221E]/60 bg-[#12110F]/30 relative">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Split Screen left visual decoration */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="lg:col-span-5 grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <RevealImage
                  src={scrapedPosts[2]?.displayUrl || heroImage}
                  alt="Luminous Bridal Makeup Work"
                  className="aspect-[3/4] rounded-sm border border-[#24221E] shadow-md transition-all duration-300 hover:scale-102 hover:-rotate-1"
                  sizes="200px"
                />
                <motion.div 
                  variants={fadeInUp}
                  className="bg-[#12110F] border border-[#24221E] p-6 text-center rounded-sm shadow-md"
                >
                  <Award className="h-6 w-6 text-[#D4BC96] mx-auto mb-2 animate-pulse" />
                  <p className="text-xs uppercase tracking-widest text-[#F5F2EB]/60">Signature Bridal</p>
                  <p className="font-serif text-lg text-[#D4BC96] mt-1">Artistry</p>
                </motion.div>
              </div>
              <div className="space-y-4 pt-12">
                <motion.div 
                  variants={fadeInUp}
                  className="bg-[#12110F] border border-[#24221E] p-6 text-center rounded-sm shadow-md"
                >
                  <Clock className="h-6 w-6 text-[#D4BC96] mx-auto mb-2" />
                  <p className="text-xs uppercase tracking-widest text-[#F5F2EB]/60">Wedding Season</p>
                  <p className="font-serif text-lg text-[#D4BC96] mt-1">2026 Open</p>
                </motion.div>
                <RevealImage
                  src={scrapedPosts[4]?.displayUrl || heroImage}
                  alt="Elegant Hairstyling detail"
                  className="aspect-[3/4] rounded-sm border border-[#24221E] shadow-md transition-all duration-300 hover:scale-102 hover:rotate-1"
                  sizes="200px"
                />
              </div>
            </motion.div>

            {/* Split Screen right bio details */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="lg:col-span-7 space-y-6"
            >
              <SectionTitle subtitle="The Artist Profile" title={siteContent.about.title} />
              <p className="font-serif text-xl text-[#D4BC96] font-light italic">{siteContent.about.subtitle}</p>
              <p className="text-base text-[#F5F2EB]/70 font-light leading-relaxed">
                {siteContent.about.description}
              </p>
              <p className="text-base text-[#F5F2EB]/70 font-light leading-relaxed">
                We believe in personalized beauty styling. Every bridal look, soft glam finish, or hairstyle is meticulously curated to align with your personal aesthetic, wedding outfit tones, and event settings.
              </p>
              
              <div className="pt-4 flex flex-col sm:flex-row gap-6 text-sm text-[#F5F2EB]/80 font-light">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-[#D4BC96] shrink-0" />
                  <span>Available in Pune and travel-ready across India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-[#D4BC96] shrink-0" />
                  <span>Booking advances secure date exclusivity</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Portfolio Section with play-on-hover videos */}
      <section id="portfolio" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionTitle subtitle="Instagram Gallery" title="Recent Transformations" />
            
            {/* Filter Tabs */}
            <div className="flex gap-2 border-b border-[#24221E] pb-1">
              {["all", "images", "videos"].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`relative px-4 py-2 text-xs uppercase tracking-widest font-semibold transition-colors border-b-2 -mb-[3px] ${
                    activeTab === tab ? "border-[#D4BC96] text-[#D4BC96]" : "border-transparent text-[#F5F2EB]/60 hover:text-[#F5F2EB]"
                  }`}
                >
                  {tab === "all" ? "All Work" : tab === "images" ? "Photos" : "Reels"}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout of Posts with Play-on-Hover PortfolioItems */}
          <motion.div 
            layout 
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post) => (
                <PortfolioItem
                  key={post.id}
                  post={post}
                  onClick={() => setSelectedPost(post)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
          
          {/* Direct Link to Instagram Bio */}
          <div className="mt-12 text-center">
            <a 
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#D4BC96] hover:text-[#F4EFE6] transition-colors py-2 border-b border-[#D4BC96]/30 hover:border-[#F4EFE6]"
            >
              See all shared works on Instagram <Instagram className="h-4 w-4" />
            </a>
          </div>

        </div>
      </section>

      {/* Services and Pricing Section with animated cards */}
      <section id="services" className="py-28 bg-[#12110F]/30 border-y border-[#24221E]/60">
        <div className="mx-auto max-w-7xl px-6">
          
          <SectionTitle subtitle="The Offerings" title="Services & Bridal Pricing" align="center" />

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {siteContent.services.map((service) => (
              <motion.div 
                key={service.id}
                variants={fadeInUp}
                whileHover={{ 
                  y: -6, 
                  borderColor: "rgba(212, 188, 150, 0.4)",
                  boxShadow: "0 10px 20px rgba(212, 188, 150, 0.05)"
                }}
                className="bg-[#12110F] border border-[#24221E] p-8 rounded-sm transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-serif text-xl md:text-2xl text-[#F5F2EB]">{service.name}</h3>
                    <div className="text-right">
                      <p className="font-serif text-xl text-[#D4BC96] whitespace-nowrap">{service.price}</p>
                      {service.isGuessedPrice && (
                        <span className="text-[10px] uppercase tracking-widest text-[#A48B69] block mt-1">DEMO PRICE</span>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-[#F5F2EB]/70 font-light leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2 pt-6 border-t border-[#24221E]/80">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-xs text-[#F5F2EB]/80 font-light">
                        <Check className="h-3.5 w-3.5 text-[#D4BC96] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <motion.a 
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Priyanka%2C%20I%20would%20like%20to%20inquire%20about%20booking%20the%20${encodeURIComponent(service.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#D4BC96] hover:text-[#F4EFE6] transition-colors"
                  >
                    Inquire Booking <ArrowRight className="h-3.5 w-3.5" />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 bg-[#12110F] border border-[#24221E] p-6 max-w-3xl mx-auto rounded-sm text-center">
            <p className="text-xs text-[#F5F2EB]/60 font-light">
              <span className="text-[#D4BC96] font-semibold uppercase tracking-wider block sm:inline mr-2">Disclaimer:</span> 
              Pricing displayed above is for demonstration purposes. Please contact us with details about your venue location and date requirements to receive a formal invoice quote.
            </p>
          </div>

        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-28 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle subtitle="Client Love" title="Testimonials" align="center" />

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          >
            {siteContent.testimonials.map((review) => (
              <motion.div 
                key={review.id}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                className="bg-[#12110F] border border-[#24221E] p-8 rounded-sm relative flex flex-col justify-between shadow-md transition-all duration-300 hover:border-[#D4BC96]/30"
              >
                <div className="space-y-4">
                  <div className="font-serif text-5xl text-[#D4BC96]/30 leading-none">“</div>
                  <p className="text-sm md:text-base text-[#F5F2EB]/80 font-light italic leading-relaxed">
                    {review.quote}
                  </p>
                </div>
                
                <div className="pt-6 mt-6 border-t border-[#24221E] flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-base text-[#F5F2EB]">{review.clientName}</h4>
                    <p className="text-xs text-[#F5F2EB]/50 uppercase tracking-widest mt-0.5">{review.role}</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4BC96] px-2.5 py-1 bg-[#24221E] rounded-sm">
                    {review.source}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="py-28 bg-[#12110F]/30 border-t border-[#24221E]/60">
        <div className="mx-auto max-w-4xl px-6">
          
          <SectionTitle subtitle="Common Queries" title="Frequently Asked Questions" align="center" />

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-4"
          >
            {siteContent.faqs.map((faq) => (
              <motion.div 
                key={faq.id}
                variants={fadeInUp}
                className="border border-[#24221E] bg-[#12110F] rounded-sm transition-colors duration-300 hover:border-[#D4BC96]/30"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-serif text-base md:text-lg text-[#F5F2EB]">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openFaq === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-5 w-5 text-[#D4BC96]" />
                  </motion.div>
                </button>
                
                <AnimatePresence initial={false}>
                  {openFaq === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 border-t border-[#24221E]/50 text-sm md:text-base text-[#F5F2EB]/70 font-light leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Contact & Booking CTA Section with pulsing booking border */}
      <section id="booking" className="py-28 relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-[#12110F] border border-[#24221E] rounded-sm p-8 md:p-16 text-center space-y-8 relative shadow-2xl overflow-hidden"
          >
            {/* Decorative gold border pulsator */}
            <motion.div 
              animate={{ 
                opacity: [0.3, 0.6, 0.3],
                scaleX: [1, 1.05, 1]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4BC96] to-transparent"
            />
            
            <div className="max-w-2xl mx-auto space-y-4">
              <p className="text-xs uppercase tracking-widest text-[#D4BC96] font-semibold tracking-[0.2em]">Reserve Your Date</p>
              <h2 className="font-serif text-3xl md:text-5xl text-[#F5F2EB] tracking-tight leading-tight">
                Secure your booking for the <span className="italic font-normal gold-gradient">2026 wedding dates.</span>
              </h2>
              <p className="text-base text-[#F5F2EB]/70 font-light leading-relaxed">
                Dates are limited to ensure the highest standards of attention and styling for each bride. Reach out now to discuss your requirements and check availability.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-4">
              {/* Pulsing primary CTA button with diagonal sweep */}
              <motion.a 
                href={siteConfig.whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(212, 188, 150, 0.35)" }}
                whileTap={{ scale: 0.98 }}
                animate={{ boxShadow: ["0 0 10px rgba(212, 188, 150, 0.1)", "0 0 20px rgba(212, 188, 150, 0.2)", "0 0 10px rgba(212, 188, 150, 0.1)"] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#D4BC96] text-[#0A0908] px-8 py-4 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all duration-300 group/bottom-wa"
              >
                {/* Diagonal Shine Effect */}
                <span className="absolute inset-0 w-1/2 h-full bg-white/25 transform -skew-x-25 -translate-x-full group-hover/bottom-wa:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none"></span>
                <MessageCircle className="h-4 w-4" /> Message on WhatsApp
              </motion.a>
              <motion.a 
                href={`tel:${siteConfig.contactPhone.replace(/\s+/g, '')}`}
                whileHover={{ scale: 1.02, borderColor: "#D4BC96" }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-[#24221E] px-8 py-4 text-xs font-semibold uppercase tracking-widest rounded-sm text-[#F5F2EB] hover:text-[#D4BC96] transition-all duration-300"
              >
                <Phone className="h-4 w-4" /> Call Direct: {siteConfig.contactPhone}
              </motion.a>
            </div>

            <div className="pt-8 border-t border-[#24221E]/60 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#F5F2EB]/50 tracking-wider">
              <div className="flex items-center justify-center gap-2">
                <MapPin className="h-4 w-4 text-[#D4BC96] shrink-0" />
                <span>Serving Pune & Travel Worldwide</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4 text-[#D4BC96] shrink-0" />
                <span>{siteConfig.contactEmail}</span>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080706] border-t border-[#24221E] py-12">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <div className="flex items-center gap-4 text-center md:text-left justify-center md:justify-start">
            <div className="relative h-10 w-10 rounded-full overflow-hidden border border-[#D4BC96]/30">
              <Image 
                src="/photos/logo.jpg" 
                alt="Priyanka Ghule Makeup Studio Logo" 
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <div className="space-y-0.5 text-left">
              <h4 className="font-serif text-base tracking-wider text-[#F5F2EB]">PRIYANKA GHULE</h4>
              <p className="text-xs text-[#F5F2EB]/40 font-light">© 2026. All rights reserved. Located in Pune, Maharashtra.</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <a 
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F2EB]/60 hover:text-[#D4BC96] transition-colors"
              aria-label="Instagram Profile Link"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a 
              href={siteConfig.whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F5F2EB]/60 hover:text-[#D4BC96] transition-colors"
              aria-label="WhatsApp Contact Link"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Portfolio Lightbox Modal with scale/fade animations */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0908]/95 p-4 backdrop-blur-sm"
          >
            <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedPost(null)}></div>
            
            <motion.div 
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative z-10 w-full max-w-4xl bg-[#12110F] border border-[#24221E] rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-2 aspect-auto md:aspect-[16/10] shadow-2xl"
            >
              
              {/* Left Column: Visual Container (Image or Video) */}
              <div className="relative aspect-square md:aspect-auto md:h-full bg-[#080706] flex items-center justify-center border-b md:border-b-0 md:border-r border-[#24221E]">
                {selectedPost.type === "Video" && selectedPost.videoUrl ? (
                  <div className="w-full h-full relative flex items-center justify-center">
                    <video 
                      src={selectedPost.videoUrl} 
                      controls 
                      className="w-full h-full object-contain md:max-h-full"
                      autoPlay
                      loop
                      muted={isMuted}
                    />
                    {/* Floating mute controller */}
                    <button 
                      onClick={() => setIsMuted(!isMuted)}
                      className="absolute bottom-4 right-4 z-20 h-9 w-9 rounded-full bg-black/60 border border-white/10 text-white flex items-center justify-center hover:scale-105 transition-transform"
                      aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </button>
                  </div>
                ) : (
                  <Image 
                    src={selectedPost.displayUrl || "/photos/profile_pic.jpg"} 
                    alt="Makeup transformation detail"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
              </div>

              {/* Right Column: Copy and Metadata details */}
              <div className="p-6 md:p-8 flex flex-col justify-between h-full bg-[#12110F]">
                
                {/* Header info */}
                <div className="space-y-4 overflow-y-auto max-h-[300px] pr-2 scrollbar-thin">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-[#D4BC96] font-semibold px-2.5 py-1 bg-[#24221E] rounded-sm">
                      {selectedPost.type === "Video" ? "Reel Video" : "Transformation"}
                    </span>
                    <button 
                      onClick={() => setSelectedPost(null)}
                      className="text-[#F5F2EB]/60 hover:text-[#D4BC96] transition-colors p-1"
                      aria-label="Close details"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg text-[#F5F2EB] leading-snug">
                      {selectedPost.locationName || "Priyanka Ghule Makeup Studio"}
                    </h3>
                    <p className="text-xs text-[#F5F2EB]/40">
                      Shared on {new Date(selectedPost.timestamp).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  </div>

                  <p className="text-sm text-[#F5F2EB]/85 font-light leading-relaxed whitespace-pre-wrap">
                    {selectedPost.caption || "No description shared."}
                  </p>
                </div>

                {/* Engagement & Link footer */}
                <div className="pt-6 mt-6 border-t border-[#24221E] space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#F5F2EB]/60">
                    <span className="flex items-center gap-1">
                      <Instagram className="h-4 w-4" /> {selectedPost.likesCount} Likes
                    </span>
                    {selectedPost.commentsCount > 0 && (
                      <span>{selectedPost.commentsCount} Comments</span>
                    )}
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a 
                      href={selectedPost.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 border border-[#24221E] hover:border-[#D4BC96] py-3 text-xs uppercase tracking-widest font-semibold rounded-sm text-[#F5F2EB] hover:text-[#D4BC96] transition-colors"
                    >
                      View on Instagram <Instagram className="h-4 w-4" />
                    </a>
                    <motion.a 
                      href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Priyanka%2C%20I%20would%20like%20to%20inquire%20about%20booking%20an%20appointment%20similar%20to%20your%20post%20https://www.instagram.com/p/${selectedPost.shortCode}/.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative overflow-hidden flex-1 inline-flex items-center justify-center gap-2 bg-[#D4BC96] py-3 text-xs uppercase tracking-widest font-semibold text-[#0A0908] rounded-sm transition-all duration-300 group/modal-wa"
                    >
                      {/* Diagonal Shine Effect */}
                      <span className="absolute inset-0 w-1/2 h-full bg-white/25 transform -skew-x-25 -translate-x-full group-hover/modal-wa:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none"></span>
                      <span className="z-10 flex items-center justify-center gap-2">Inquire Style <MessageCircle className="h-4 w-4" /></span>
                    </motion.a>
                  </div>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
