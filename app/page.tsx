"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Preloader from "@/components/Preloader";
import Hero3D from "@/components/Hero3D";

gsap.registerPlugin(ScrollTrigger);

interface SectionProps {
  title: string;
}

const Section = ({ title }: SectionProps) => (
  <div className="h-screen flex items-center justify-center text-4xl font-bold">
    {title}
  </div>
);

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [videoStarted, setVideoStarted] = useState(false);

  const heroVOuterRef = useRef<HTMLDivElement>(null);
  const heroVInnerRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroVideoWrapRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  const sectionTitles = [
    "We Create Experiences",
    "3D & Motion Design",
    "Advanced Web Solutions",
  ];

  /* ---------------- PRELOADER ---------------- */
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  /* ---------------- GSAP ---------------- */
  useEffect(() => {
    if (loading) return;
    if (!loaded) return;

    window.scrollTo(0, 0);

    // INITIAL STATES
    gsap.set(heroVInnerRef.current, {
      scale: 1,
      transformOrigin: "50% 50%",
    });

    gsap.set(heroTextRef.current, {
      autoAlpha: 1,
      y: 0,
      opacity: 1,
      zIndex: 20,
    });

    gsap.set(heroVideoWrapRef.current, {
      autoAlpha: 0,
      y: 40,
    });

    // Smooth fade-in for headings on page load
    gsap.from(heroTextRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power2.out",
    });

    // SCROLL-BASED ANIMATION
    const heroTL = gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "+=800",
        scrub: true,
        pin: true,
        // ✅ Add onUpdate to handle heading opacity on scroll back
        onUpdate: (self) => {
          const progress = self.progress; // 0 at top, 1 at end
          // Fade out heading when scrolling down, fade in when scrolling up
          if (heroTextRef.current) {
            heroTextRef.current.style.opacity = String(1 - progress);
          }
        },
      },
    });

    // 1️⃣ V grows
    heroTL.to(heroVInnerRef.current, {
      scale: 2.2,
      ease: "power2.out",
    });

    // 2️⃣ Headings fade out slightly later
    heroTL.to(
      heroTextRef.current,
      {
        autoAlpha: 0,
        y: -30,
        ease: "power2.out",
      },
      0.1
    );

    // 3️⃣ Show video
    heroTL.to(
      heroVideoWrapRef.current,
      {
        autoAlpha: 1,
        y: 0,
        ease: "power2.out",
      },
      0.2
    );

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [loading]);

  /* ---------------- VIDEO PLAY ---------------- */
  const handlePlayClick = () => {
    if (!heroVideoRef.current) return;
    heroVideoRef.current.play();
    heroVideoRef.current.controls = true;
    setVideoStarted(true);
  };

  return (
    <>
      {loading && <Preloader onFinish={() => setLoaded(true)} />}

      {!loading && (
        <>
          {/* ---------------- HERO ---------------- */}
          <section
            id="hero"
            className="relative h-screen bg-black overflow-hidden"
          >
            {/* V BACKGROUND */}
            <div
              ref={heroVOuterRef}
              className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center"
            >
              <div
                ref={heroVInnerRef}
                className="w-[70vw] h-[70vh] max-w-225 max-h-225 flex items-center justify-center"
              >
                <Hero3D />
              </div>
            </div>

            {/* HERO CONTENT */}
            <div className="relative z-10 w-[90%] mx-auto h-full">
              {/* HEADING (position absolute & centered vertically) */}
              <div
                ref={heroTextRef}
                className="w-1/2 absolute top-1/2 left-0 transform -translate-y-1/2 text-left z-20"
              >
                <h1 className="text-3xl md:text-4xl font-bold text-white">
                  Advanced Team®
                </h1>
                <h2 className="text-2xl md:text-4xl text-white mt-4">
                  Digital Design Boutique with Focus on Aesthetics
                </h2>
              </div>

              {/* VIDEO */}
              <div
                ref={heroVideoWrapRef}
                className="relative w-full aspect-video mx-auto mt-0"
              >
                <video
                  ref={heroVideoRef}
                  src="/videos/showreel_preview.mp4"
                  className="w-full h-full object-cover rounded-xl shadow-2xl"
                  muted
                  playsInline
                />
                {!videoStarted && (
                  <button
                    onClick={handlePlayClick}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl"
                  >
                    <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center text-2xl">
                      ▶
                    </div>
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* SECTIONS */}
          {sectionTitles.map((title, i) => (
            <Section key={i} title={title} />
          ))}
        </>
      )}
    </>
  );
}

// "use client";

// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import Preloader from "@/components/Preloader";
// import Hero3D from "@/components/Hero3D";

// gsap.registerPlugin(ScrollTrigger);

// interface SectionProps {
//   title: string;
// }

// const Section = ({ title }: SectionProps) => (
//   <div className="h-screen flex items-center justify-center text-4xl font-bold">
//     {title}
//   </div>
// );

// export default function Home() {
//   const [loading, setLoading] = useState(true);
//   const [videoStarted, setVideoStarted] = useState(false);

//   const heroVOuterRef = useRef<HTMLDivElement>(null);
//   const heroVInnerRef = useRef<HTMLDivElement>(null);
//   const heroTextRef = useRef<HTMLDivElement>(null);
//   const heroVideoWrapRef = useRef<HTMLDivElement>(null);
//   const heroVideoRef = useRef<HTMLVideoElement>(null);

//   const sectionTitles = [
//     "We Create Experiences",
//     "3D & Motion Design",
//     "Advanced Web Solutions",
//   ];

//   /* ---------------- PRELOADER ---------------- */
//   useEffect(() => {
//     const t = setTimeout(() => setLoading(false), 2000);
//     return () => clearTimeout(t);
//   }, []);

//   /* ---------------- GSAP ---------------- */
//   useEffect(() => {
//     if (loading) return;

//     window.scrollTo(0, 0);

//     const heroTL = gsap.timeline({
//       scrollTrigger: {
//         trigger: "#hero",
//         start: "top top",
//         end: "+=1200",
//         scrub: true,
//         pin: true,
//       },
//     });

//     // SAFE INITIAL STATES
//     gsap.set(heroVInnerRef.current, {
//       scale: 1,
//       transformOrigin: "50% 50%",
//     });

//     // ✅ Fix: ensure headings are visible initially
//     gsap.set(heroTextRef.current, {
//       autoAlpha: 1,
//       y: 0,
//       opacity: 1,
//     });

//     gsap.set(heroVideoWrapRef.current, {
//       autoAlpha: 0,
//       y: 40,
//     });

//     // 1️⃣ GROW V (CENTERED & CLIPPED)
//     heroTL.to(
//       heroVInnerRef.current,
//       {
//         scale: 2.2,
//         ease: "power2.out",
//         duration: 1,
//       },
//       0
//     );

//     // 2️⃣ KEEP HEADING VISIBLE LONGER
//     heroTL.to(
//       heroTextRef.current,
//       {
//         autoAlpha: 0,
//         y: -30,
//         ease: "power2.out",
//         duration: 0.6,
//         immediateRender: false,
//       },
//       0.6
//     );

//     // 3️⃣ SHOW VIDEO AFTER HEADING
//     heroTL.to(
//       heroVideoWrapRef.current,
//       {
//         autoAlpha: 1,
//         y: 0,
//         ease: "power2.out",
//         duration: 0.8,
//       },
//       0.9
//     );

//     return () => ScrollTrigger.getAll().forEach((t) => t.kill());
//   }, [loading]);

//   /* ---------------- VIDEO PLAY ---------------- */
//   const handlePlayClick = () => {
//     if (!heroVideoRef.current) return;
//     heroVideoRef.current.play();
//     heroVideoRef.current.controls = true;
//     setVideoStarted(true);
//   };

//   return (
//     <>
//       {loading && <Preloader />}

//       {!loading && (
//         <>
//           {/* ---------------- HERO ---------------- */}
//           <section
//             id="hero"
//             className="relative h-screen bg-black overflow-hidden"
//           >
//             {/* V BACKGROUND (ABSOLUTE + CLIPPED) */}
//             <div
//               ref={heroVOuterRef}
//               className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center"
//             >
//               <div
//                 ref={heroVInnerRef}
//                 className="w-[70vw] h-[70vh] max-w-225 max-h-225 flex items-center justify-center"
//               >
//                 <Hero3D />
//               </div>
//             </div>

//             {/* LEFT CONTENT */}
//             <div className="relative z-10 w-[90%]">
//               <div className="max-w-full mx-auto flex flex-col gap-8 text-left">
//                 {/* HEADING */}
//                 <div
//                   ref={heroTextRef}
//                   className="relative z-20 opacity-100" // ✅ fix applied here
//                 >
//                   <h1 className="text-5xl md:text-6xl font-bold text-white">
//                     Advanced Team®
//                   </h1>
//                   <h2 className="text-2xl md:text-4xl text-gray-400 mt-4">
//                     Digital Design Boutique with Focus on Aesthetics
//                   </h2>
//                 </div>

//                 {/* VIDEO (PORTRAIT) */}
//                 <div
//                   ref={heroVideoWrapRef}
//                   className="relative w-full aspect-9/16"
//                 >
//                   <video
//                     ref={heroVideoRef}
//                     src="/videos/showreel_preview.mp4"
//                     className="w-full h-full object-cover rounded-xl shadow-2xl"
//                     muted
//                     playsInline
//                   />

//                   {!videoStarted && (
//                     <button
//                       onClick={handlePlayClick}
//                       className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl"
//                     >
//                       <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center text-2xl">
//                         ▶
//                       </div>
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* ---------------- SECTIONS ---------------- */}
//           {sectionTitles.map((title, i) => (
//             <Section key={i} title={title} />
//           ))}
//         </>
//       )}
//     </>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import Preloader from "@/components/Preloader";
// import Hero3D from "@/components/Hero3D";
// import Section from "@/components/Section";

// gsap.registerPlugin(ScrollTrigger);

// export default function Home() {
//   const [loaded, setLoaded] = useState(false);

//   useEffect(() => {
//     if (!loaded) return;

//     requestAnimationFrame(() => {
//       ScrollTrigger.refresh();
//     });

//     ScrollTrigger.create({
//       trigger: "#hero",
//       start: "top top",
//       end: "bottom top",
//       pin: true,
//       pinSpacing: true,
//     });
//   }, [loaded]);

//   // When preloader finishes
//   useEffect(() => {
//     if (!loaded) return;

//     window.scrollTo(0, 0);
//     ScrollTrigger.refresh();

//     // PIN HERO
//     ScrollTrigger.create({
//       trigger: "#hero",
//       start: "top top",
//       end: "bottom top",
//       pin: true,
//       pinSpacing: true,
//     });
//   }, [loaded]);

//   // HERO TEXT SCROLL ANIMATION
//   useEffect(() => {
//     if (!loaded) return;

//     const heroText = document.querySelector(".hero-text") as HTMLElement;
//     if (!heroText) return;

//     // Set initial state
//     gsap.set(heroText, { opacity: 1, y: 0 });

//     // Scroll animation
//     gsap.to(heroText, {
//       opacity: 0,
//       y: -120,
//       ease: "none",
//       scrollTrigger: {
//         trigger: "#hero",
//         start: "top top",
//         end: "center top",
//         scrub: true, // reversible on scroll up
//         invalidateOnRefresh: true,
//       },
//     });

//     return () => ScrollTrigger.getAll().forEach((t) => t.kill());
//   }, [loaded]);

//   return (
//     <>
//       {!loaded && <Preloader onFinish={() => setLoaded(true)} />}

//       {loaded && (
//         <>
//           <section
//             id="hero"
//             className="h-screen bg-black flex flex-col justify-center items-center relative"
//           >
//             <div className="hero-text  space-y-4">
//               <h1 className="text-3xl md:text-5xl font-medium text-gray-300">
//                 Advanced Team®
//               </h1>
//               <h1 className="text-3xl md:text-5xl font-medium text-gray-300">
//                 Digital Design Boutique with Focus on Aesthetics
//               </h1>
//             </div>

//             <Hero3D />
//           </section>

//           <Section title="We Create Experiences" />
//           <Section title="3D & Motion Design" />
//           <Section title="Advanced Web Solutions" />
//         </>
//       )}
//     </>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import Preloader from "@/components/Preloader";
// import Hero3D from "@/components/Hero3D";
// import Section from "@/components/Section";

// gsap.registerPlugin(ScrollTrigger);

// export default function Home() {
//   const [loaded, setLoaded] = useState(false);

//   // INIT GSAP AFTER PRELOADER
//   useEffect(() => {
//     if (!loaded) return;

//     window.scrollTo(0, 0);

//     // HERO PIN (ONLY ONCE)
//     const heroPin = ScrollTrigger.create({
//       trigger: "#hero",
//       start: "top top",
//       end: "bottom top",
//       pin: true,
//       pinSpacing: true,
//       invalidateOnRefresh: true,
//     });

//     // HERO TEXT FADE
//     const heroText = document.querySelector(".hero-text") as HTMLElement;

//     if (heroText) {
//       gsap.set(heroText, { opacity: 1, y: 0 });

//       gsap.to(heroText, {
//         opacity: 0,
//         y: -120,
//         ease: "none",
//         scrollTrigger: {
//           trigger: "#hero",
//           start: "top top",
//           end: "center top",
//           scrub: true,
//           invalidateOnRefresh: true,
//         },
//       });
//     }

//     ScrollTrigger.refresh();

//     return () => {
//       heroPin.kill();
//       ScrollTrigger.getAll().forEach((t) => t.kill());
//     };
//   }, [loaded]);

//   return (
//     <>
//       {!loaded && <Preloader onFinish={() => setLoaded(true)} />}

//       {loaded && (
//         <>
//           <section
//             id="hero"
//             className="h-screen bg-black flex flex-col justify-center items-center relative pt-24"
//           >
//             <div className="hero-text space-y-4">
//               <h1 className="text-3xl md:text-5xl font-medium text-gray-300">
//                 Advanced Team®
//               </h1>
//               <h1 className="text-3xl md:text-5xl font-medium text-gray-300">
//                 Digital Design Boutique with Focus on Aesthetics
//               </h1>
//             </div>

//             <Hero3D />
//           </section>

//           <Section title="We Create Experiences" />
//           <Section title="3D & Motion Design" />
//           <Section title="Advanced Web Solutions" />
//         </>
//       )}
//     </>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import Preloader from "@/components/Preloader";
// import Hero3D from "@/components/Hero3D";
// import Section from "@/components/Section";

// gsap.registerPlugin(ScrollTrigger);

// export default function Home() {
//   const [loaded, setLoaded] = useState(false);

//   // INIT GSAP AFTER PRELOADER
//   useEffect(() => {
//     if (!loaded) return;

//     window.scrollTo(0, 0);

//     // HERO PIN (ONLY ONCE)
//     const heroPin = ScrollTrigger.create({
//       trigger: "#hero",
//       start: "top top",
//       end: "bottom top",
//       pin: true,
//       pinSpacing: true,
//       invalidateOnRefresh: true,
//     });

//     // HERO TEXT FADE
//     const heroText = document.querySelector(".hero-text") as HTMLElement;

//     if (heroText) {
//       gsap.set(heroText, { opacity: 1, y: 0 });

//       gsap.to(heroText, {
//         opacity: 0,
//         y: -120,
//         ease: "none",
//         scrollTrigger: {
//           trigger: "#hero",
//           start: "top top",
//           end: "center top",
//           scrub: true,
//           invalidateOnRefresh: true,
//         },
//       });
//     }

//     ScrollTrigger.refresh();

//     return () => {
//       heroPin.kill();
//       ScrollTrigger.getAll().forEach((t) => t.kill());
//     };
//   }, [loaded]);

//   return (
//     <>
//       {!loaded && <Preloader onFinish={() => setLoaded(true)} />}

//       {loaded && (
//         <>
//           {/* HERO SECTION */}
//           <section
//             id="hero"
//             className="relative h-screen bg-black flex flex-col justify-center items-center pt-24"
//           >
//             <div className="hero-text space-y-4 relative z-10">
//               <h1 className="text-3xl md:text-5xl font-medium text-gray-300">
//                 Advanced Team®
//               </h1>
//               <h1 className="text-3xl md:text-5xl font-medium text-gray-300">
//                 Digital Design Boutique with Focus on Aesthetics
//               </h1>
//             </div>

//             {/* HERO 3D BACKGROUND */}
//             <div className="absolute inset-0 z-0 pointer-events-none">
//               <Hero3D />
//             </div>
//           </section>

//           {/* SECTIONS */}
//           <div className="relative z-10">
//             <Section title="We Create Experiences" />
//             <Section title="3D & Motion Design" />
//             <Section title="Advanced Web Solutions" />
//           </div>
//         </>
//       )}
//     </>
//   );
// }

// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// interface SectionProps {
//   title: string;
// }

// const Section: React.FC<SectionProps> = ({ title }) => (
//   <div className="h-screen flex items-center justify-center text-4xl font-bold">
//     {title}
//   </div>
// );

// export default function Home() {
//   const sectionsRef = useRef<HTMLDivElement[]>([]);

//   useEffect(() => {
//     sectionsRef.current.forEach((section) => {
//       gsap.fromTo(
//         section,
//         { autoAlpha: 0, y: 50 },
//         {
//           duration: 1,
//           autoAlpha: 1,
//           y: 0,
//           scrollTrigger: {
//             trigger: section,
//             start: "top 80%",
//             end: "bottom 20%",
//             toggleActions: "play reverse play reverse", // <-- ensures reappear on scroll up
//             markers: false, // set true if you want debug markers
//           },
//         }
//       );
//     });
//   }, []);

//   return (
//     <div>
//       <div className="relative z-10">
//         {[
//           "We Create Experiences",
//           "3D & Motion Design",
//           "Advanced Web Solutions",
//         ].map((title, idx) => (
//           <Section
//             key={idx}
//             title={title}
//             ref={(el: HTMLDivElement) => {
//               if (el) sectionsRef.current[idx] = el;
//             }}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import Preloader from "@/components/Preloader";
// import Hero3D from "@/components/Hero3D";

// gsap.registerPlugin(ScrollTrigger);

// interface SectionProps {
//   title: string;
// }

// const Section: React.FC<SectionProps> = ({ title }) => (
//   <div className="h-screen flex items-center justify-center text-4xl font-bold">
//     {title}
//   </div>
// );

// export default function Home() {
//   const [loading, setLoading] = useState(true);
//   const sectionsRef = useRef<HTMLDivElement[]>([]);

//   // Simulate preloader duration
//   useEffect(() => {
//     const timer = setTimeout(() => setLoading(false), 2000); // adjust duration
//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     sectionsRef.current.forEach((section) => {
//       gsap.fromTo(
//         section,
//         { autoAlpha: 0, y: 50 },
//         {
//           duration: 1,
//           autoAlpha: 1,
//           y: 0,
//           scrollTrigger: {
//             trigger: section,
//             start: "top 80%",
//             end: "bottom 20%",
//             toggleActions: "play reverse play reverse", // reappear on scroll up
//             markers: false,
//           },
//         }
//       );
//     });
//   }, []);

//   return (
//     <>
//       {loading && <Preloader />}

//       {!loading && (
//         <div>
//           {/* Hero Section */}
//           <div className="relative z-20">
//             <Hero3D />
//           </div>

//           {/* Sections */}
//           <div className="relative z-10">
//             {[
//               "We Create Experiences",
//               "3D & Motion Design",
//               "Advanced Web Solutions",
//             ].map((title, idx) => (
//               <Section
//                 key={idx}
//                 title={title}
//                 ref={(el: HTMLDivElement) => {
//                   if (el) sectionsRef.current[idx] = el;
//                 }}
//               />
//             ))}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// "use client";

// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import Preloader from "@/components/Preloader";
// import Hero3D from "@/components/Hero3D";

// gsap.registerPlugin(ScrollTrigger);

// interface SectionProps {
//   title: string;
// }

// const Section: React.FC<SectionProps> = ({ title }) => (
//   <div className="h-screen flex items-center justify-center text-4xl font-bold">
//     {title}
//   </div>
// );

// export default function Home() {
//   const [loading, setLoading] = useState(true);
//   const sectionsRef = useRef<HTMLDivElement[]>([]);
//   const headingsRef = useRef<HTMLDivElement[]>([]);

//   // Preloader simulation
//   useEffect(() => {
//     const timer = setTimeout(() => setLoading(false), 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   // Animate headings above V
//   useEffect(() => {
//     headingsRef.current.forEach((heading, idx) => {
//       gsap.fromTo(
//         heading,
//         { autoAlpha: 0, y: 30 },
//         {
//           duration: 1,
//           autoAlpha: 1,
//           y: 0,
//           delay: idx * 0.3, // stagger the headings
//           scrollTrigger: {
//             trigger: heading,
//             start: "top 90%",
//             end: "bottom 10%",
//             toggleActions: "play reverse play reverse",
//             markers: false,
//           },
//         }
//       );
//     });
//   }, []);

//   // Animate sections sequentially
//   useEffect(() => {
//     sectionsRef.current.forEach((section, idx) => {
//       gsap.fromTo(
//         section,
//         { autoAlpha: 0, y: 50 },
//         {
//           duration: 1,
//           autoAlpha: 1,
//           y: 0,
//           delay: idx * 0.2,
//           scrollTrigger: {
//             trigger: section,
//             start: "top 80%",
//             end: "bottom 20%",
//             toggleActions: "play reverse play reverse",
//             markers: false,
//           },
//         }
//       );
//     });
//   }, []);

//   return (
//     <>
//       {loading && <Preloader />}

//       {!loading && (
//         <div>
//           {/* Hero Section */}
//           <div className="relative z-20 h-screen flex flex-col items-center justify-center">
//             <Hero3D />

//             {/* Two headings layered above "V" */}
//             <div className="absolute top-1/4 z-30">
//               {["Your First Heading", "Your Second Heading"].map(
//                 (text, idx) => (
//                   <div
//                     key={idx}
//                     className="text-white text-4xl md:text-6xl font-bold"
//                     ref={(el: HTMLDivElement) => {
//                       if (el) headingsRef.current[idx] = el;
//                     }}
//                   >
//                     {text}
//                   </div>
//                 )
//               )}
//             </div>
//           </div>

//           {/* Sections */}
//           <div className="relative z-10">
//             {[
//               "We Create Experiences",
//               "3D & Motion Design",
//               "Advanced Web Solutions",
//             ].map((title, idx) => (
//               <Section
//                 key={idx}
//                 title={title}
//                 ref={(el: HTMLDivElement) => {
//                   if (el) sectionsRef.current[idx] = el;
//                 }}
//               />
//             ))}
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// "use client";

// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import Preloader from "@/components/Preloader";
// import Hero3D from "@/components/Hero3D";
// import Section from "@/components/Section";

// gsap.registerPlugin(ScrollTrigger);

// export default function Home() {
//   const [loaded, setLoaded] = useState(false);
//   const sectionsRef = useRef<HTMLDivElement[]>([]);
//   const headingRef = useRef<HTMLDivElement>(null);
//   const videoRef = useRef<HTMLVideoElement>(null);

//   // Preloader simulation
//   useEffect(() => {
//     const timer = setTimeout(() => setLoaded(true), 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   // Hero Heading & Video scroll animation
//   useEffect(() => {
//     if (!loaded || !headingRef.current || !videoRef.current) return;

//     const heading = headingRef.current;
//     const video = videoRef.current;

//     // Initial states
//     gsap.set(video, { autoAlpha: 0, scale: 0.95 });

//     gsap.to(video, {
//       autoAlpha: 1,
//       scale: 1,
//       duration: 1,
//       scrollTrigger: {
//         trigger: heading,
//         start: "top center",
//         end: "bottom center",
//         scrub: true,
//         onEnter: () => video.play(),
//         onEnterBack: () => video.pause(),
//       },
//     });

//     gsap.to(heading, {
//       x: -200,
//       autoAlpha: 0,
//       duration: 1,
//       scrollTrigger: {
//         trigger: heading,
//         start: "top center",
//         end: "bottom center",
//         scrub: true,
//       },
//     });

//     return () => ScrollTrigger.getAll().forEach((t) => t.kill());
//   }, [loaded]);

//   // Animate sections sequentially
//   useEffect(() => {
//     if (!loaded) return;

//     sectionsRef.current.forEach((section, idx) => {
//       gsap.fromTo(
//         section,
//         { autoAlpha: 0, y: 50 },
//         {
//           autoAlpha: 1,
//           y: 0,
//           duration: 1,
//           delay: idx * 0.2,
//           scrollTrigger: {
//             trigger: section,
//             start: "top 80%",
//             end: "bottom 20%",
//             toggleActions: "play reverse play reverse",
//             markers: false,
//           },
//         }
//       );
//     });
//   }, [loaded]);

//   return (
//     <>
//       {!loaded && <Preloader />}

//       {loaded && (
//         <>
//           {/* Hero Section */}
//           <section
//             id="hero"
//             className="h-screen bg-black flex flex-col justify-center items-center relative"
//           >
//             {/* Heading on left */}
//             <div
//               ref={headingRef}
//               className="absolute left-10 top-1/4 text-left z-30 text-white text-4xl md:text-6xl font-bold"
//             >
//               Your Heading Here
//             </div>

//             {/* Video in center */}
//             <video
//               ref={videoRef}
//               src="/path-to-your-video.mp4" // <-- replace with your video path
//               className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-w-lg rounded-lg shadow-xl z-20"
//               muted
//               playsInline
//             />

//             {/* 3D Background */}
//             <Hero3D />
//           </section>

//           {/* Sections */}
//           {[
//             "We Create Experiences",
//             "3D & Motion Design",
//             "Advanced Web Solutions",
//           ].map((title, idx) => (
//             <Section
//               key={idx}
//               title={title}
//               ref={(el: HTMLDivElement) => {
//                 if (el) sectionsRef.current[idx] = el;
//               }}
//             />
//           ))}
//         </>
//       )}
//     </>
//   );
// }

// "use client";

// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import Preloader from "@/components/Preloader";
// import Hero3D from "@/components/Hero3D";
// import Section from "@/components/Section";

// gsap.registerPlugin(ScrollTrigger);

// export default function Home() {
//   const [loaded, setLoaded] = useState(false);
//   const sectionsRef = useRef<HTMLDivElement[]>([]);
//   const headingRef = useRef<HTMLDivElement>(null);
//   const videoRef = useRef<HTMLVideoElement>(null);

//   // Preloader simulation
//   useEffect(() => {
//     const timer = setTimeout(() => setLoaded(true), 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   // Refresh ScrollTrigger after load
//   useEffect(() => {
//     if (!loaded) return;
//     ScrollTrigger.refresh();
//   }, [loaded]);

//   // Hero heading & video animation
//   useEffect(() => {
//     if (!loaded || !headingRef.current || !videoRef.current) return;

//     const heading = headingRef.current;
//     const video = videoRef.current;

//     // Initial states
//     gsap.set(heading, { x: 0, autoAlpha: 1 });
//     gsap.set(video, { autoAlpha: 0, scale: 0.95 });

//     // Animate heading out and video in on scroll
//     gsap.to(heading, {
//       x: -200,
//       autoAlpha: 0,
//       scrollTrigger: {
//         trigger: heading,
//         start: "top center",
//         end: "bottom center",
//         scrub: true,
//       },
//     });

//     gsap.to(video, {
//       autoAlpha: 1,
//       scale: 1,
//       scrollTrigger: {
//         trigger: heading,
//         start: "top center",
//         end: "bottom center",
//         scrub: true,
//         onEnter: () => video.play(),
//         onEnterBack: () => video.pause(),
//       },
//     });

//     return () => ScrollTrigger.getAll().forEach((t) => t.kill());
//   }, [loaded]);

//   // Animate sections one by one
//   useEffect(() => {
//     if (!loaded) return;

//     sectionsRef.current.forEach((section, idx) => {
//       gsap.fromTo(
//         section,
//         { autoAlpha: 0, y: 50 },
//         {
//           autoAlpha: 1,
//           y: 0,
//           duration: 1,
//           scrollTrigger: {
//             trigger: section,
//             start: "top 85%",
//             end: "bottom 20%",
//             toggleActions: "play reverse play reverse",
//             markers: false,
//           },
//         }
//       );
//     });
//   }, [loaded]);

//   return (
//     <>
//       {!loaded && <Preloader />}

//       {loaded && (
//         <>
//           {/* Hero Section */}
//           <section
//             id="hero"
//             className="h-screen bg-black flex flex-col justify-center items-center relative overflow-hidden"
//           >
//             {/* Heading on left */}
//             <div
//               ref={headingRef}
//               className="absolute left-10 top-1/4 text-left z-30 text-white text-4xl md:text-6xl font-bold"
//             >
//               Your Heading Here
//             </div>

//             {/* Video in center */}
//             <video
//               ref={videoRef}
//               src="/path-to-your-video.mp4" // replace with your video path
//               className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-w-lg rounded-lg shadow-xl z-20"
//               muted
//               playsInline
//             />

//             {/* 3D Background */}
//             <Hero3D />
//           </section>

//           {/* Sections */}
//           {[
//             "We Create Experiences",
//             "3D & Motion Design",
//             "Advanced Web Solutions",
//           ].map((title, idx) => (
//             <Section
//               key={idx}
//               title={title}
//               ref={(el: HTMLDivElement) => {
//                 if (el) sectionsRef.current[idx] = el;
//               }}
//             />
//           ))}
//         </>
//       )}
//     </>
//   );
// }

// "use client";

// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import Preloader from "@/components/Preloader";
// import Hero3D from "@/components/Hero3D";
// import Section from "@/components/Section";

// gsap.registerPlugin(ScrollTrigger);

// export default function Home() {
//   const [loaded, setLoaded] = useState(false);
//   const sectionsRef = useRef<HTMLDivElement[]>([]);
//   const headingRef = useRef<HTMLDivElement>(null);
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const heroVRef = useRef<HTMLDivElement>(null);

//   // Preloader
//   useEffect(() => {
//     const timer = setTimeout(() => setLoaded(true), 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     if (!loaded) return;
//     ScrollTrigger.refresh();
//   }, [loaded]);

//   // Hero heading, video & V animation
//   useEffect(() => {
//     if (
//       !loaded ||
//       !headingRef.current ||
//       !videoRef.current ||
//       !heroVRef.current
//     )
//       return;

//     const heading = headingRef.current;
//     const video = videoRef.current;
//     const heroV = heroVRef.current;

//     gsap.set(heading, { x: 0, autoAlpha: 1 });
//     gsap.set(video, { autoAlpha: 0, scale: 0.95 });
//     gsap.set(heroV, { scale: 1, autoAlpha: 1 });

//     // Heading moves left & fades
//     gsap.to(heading, {
//       x: -200,
//       autoAlpha: 0,
//       scrollTrigger: {
//         trigger: "#hero",
//         start: "top top",
//         end: "bottom top",
//         scrub: true,
//       },
//     });

//     // Video fades in AFTER heading starts disappearing
//     gsap.to(video, {
//       autoAlpha: 1,
//       scale: 1,
//       scrollTrigger: {
//         trigger: "#hero",
//         start: "top top+=200", // slightly after scroll starts
//         end: "bottom top",
//         scrub: true,
//         onEnter: () => video.play(),
//         onEnterBack: () => video.pause(),
//       },
//     });

//     // Hero "V" grows
//     gsap.to(heroV, {
//       scale: 2,
//       scrollTrigger: {
//         trigger: "#hero",
//         start: "top top",
//         end: "bottom top",
//         scrub: true,
//       },
//     });

//     return () => ScrollTrigger.getAll().forEach((t) => t.kill());
//   }, [loaded]);

//   // Animate sections sequentially
//   useEffect(() => {
//     if (!loaded) return;

//     sectionsRef.current.forEach((section, idx) => {
//       gsap.fromTo(
//         section,
//         { autoAlpha: 0, y: 50 },
//         {
//           autoAlpha: 1,
//           y: 0,
//           duration: 1,
//           scrollTrigger: {
//             trigger: section,
//             start: "top 80%",
//             end: "bottom 20%",
//             toggleActions: "play reverse play reverse",
//           },
//         }
//       );
//     });
//   }, [loaded]);

//   return (
//     <>
//       {!loaded && <Preloader />}

//       {loaded && (
//         <>
//           {/* Hero Section */}
//           <section
//             id="hero"
//             className="relative h-screen bg-black flex items-center justify-center overflow-hidden"
//           >
//             {/* Hero3D background */}
//             <div className="absolute inset-0 z-0">
//               <Hero3D hideV /> {/* remove internal V */}
//             </div>

//             {/* Hero "V" */}
//             <div
//               ref={heroVRef}
//               className="absolute z-10 text-white text-[200px] md:text-[400px] font-bold opacity-20"
//               style={{ pointerEvents: "none" }}
//             >
//               V
//             </div>

//             {/* Heading */}
//             <div
//               ref={headingRef}
//               className="absolute left-10 top-1/4 z-20 text-white text-4xl md:text-6xl font-bold"
//             >
//               Your Heading Here
//             </div>

//             {/* Video */}
//             <video
//               ref={videoRef}
//               src="/videos/IMG_8630.mov"
//               className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-w-lg rounded-lg shadow-xl z-15"
//               muted
//               playsInline
//             />
//           </section>

//           {/* Sections */}
//           <div className="bg-black relative z-10">
//             {[
//               "We Create Experiences",
//               "3D & Motion Design",
//               "Advanced Web Solutions",
//             ].map((title, idx) => (
//               <Section
//                 key={idx}
//                 title={title}
//                 ref={(el: HTMLDivElement) => {
//                   if (el) sectionsRef.current[idx] = el;
//                 }}
//               />
//             ))}
//           </div>
//         </>
//       )}
//     </>
//   );
// }
