/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ShoppingBag, 
  User, 
  ArrowRight, 
  ArrowLeft, 
  ChevronRight, 
  Send,
  Star
} from "lucide-react";

export default function App() {
  return (
    <div className="bg-background text-on-surface selection:bg-primary selection:text-on-primary min-h-screen">
      {/* TopNavBar */}
      <nav className="bg-surface border-b border-outline-variant sticky top-0 z-50 flex justify-between items-center w-full px-4 md:px-margin py-6">
        <div className="font-headline-md text-headline-md font-extrabold tracking-tighter text-primary">VATRA</div>
        <div className="hidden md:flex gap-8">
          <a className="font-label-caps text-label-caps text-primary border-b-2 border-primary pb-1" href="#">Collections</a>
          <a className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors" href="#">Legacy</a>
          <a className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors" href="#">Craftsmanship</a>
          <a className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors" href="#">Shop</a>
        </div>
        <div className="flex gap-6 items-center">
          <button className="hover:text-primary-container transition-all duration-300 scale-95 active:scale-90 cursor-pointer">
            <ShoppingBag className="w-5 h-5 text-primary" />
          </button>
          <button className="hover:text-primary-container transition-all duration-300 scale-95 active:scale-90 cursor-pointer">
            <User className="w-5 h-5 text-primary" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[90vh] grid grid-cols-1 md:grid-cols-12 items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover grayscale-[0.2] brightness-90" 
            alt="High-fashion model in contemporary streetwear with Romanian embroidery"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkb9QJhfiGkrflEdS4QAEdnmE2UTL041FUs6oeDUXkdvgJLm9XByyV-GQDBHZP-XhwC19YNRzqFOlz_Re6uAM-ChFbNn9_5xUp5BM38JCipbBdKFDvwXKu3ylpUy8gwt3JAKAd-9EaaeHt59B4qoFb4qKcGAkS2dNu5s2JO9FaBJGpFiMjCbbhe4NxAAPDvrl5hDnx-xU1gpjV2E-M6vZD6S4zgT-yS8mEzs6ZJ_R_zar7DeE_aGGideVk2HN20wwU-1EDiV_nXQE" 
          />
        </div>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative z-10 md:col-start-2 md:col-span-8 px-4 md:px-margin"
        >
          <div className="bg-primary-container inline-block px-4 py-2 mb-8">
            <span className="font-label-caps text-label-caps text-on-primary">AW24 COLLECTION</span>
          </div>
          <h1 className="font-display-xl text-display-xl text-primary leading-none uppercase max-w-4xl">
            VATRA: <br /> THE NEW HERITAGE
          </h1>
          <div className="mt-12">
            <button className="bg-primary text-on-primary font-label-caps text-label-caps px-12 py-6 hover:bg-primary-container transition-all transform hover:scale-105 active:scale-95 cursor-pointer">
              SHOP THE COLLECTION
            </button>
          </div>
        </motion.div>
        <div className="absolute right-4 md:right-margin bottom-12 z-10 hidden md:block">
          <span className="font-label-caps text-label-caps text-primary [writing-mode:vertical-rl] rotate-180 uppercase tracking-widest opacity-50">
            PROVENANCE & PURPOSE / RO
          </span>
        </div>
      </header>

      <div className="w-full h-px bg-outline-variant relative flex justify-center items-center">
        <div className="bg-background px-4 text-outline text-[10px] tracking-[0.5em] font-label-caps whitespace-nowrap">× + × + × + ×</div>
      </div>

      {/* Legacy Section */}
      <section className="px-4 md:px-margin py-section-gap grid grid-cols-1 md:grid-cols-12 gap-gutter relative bg-surface-container-low ia-pattern">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="md:col-span-6 flex flex-col justify-center order-2 md:order-1"
        >
          <div className="ia-cross mb-4 pl-4">
            <span className="font-label-caps text-label-caps text-on-primary-fixed-variant uppercase">The Origin Story</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-8 max-w-md">Merging Modernity with Ancestral Motifs</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mb-12">
            VATRA reinterprets the sacred geometry of the Romanian 'IA' for the concrete landscapes of today. Each stitch is a calculated rebellion, preserving the structural integrity of ancient embroidery while challenging the boundaries of modern silhouette.
          </p>
          <a className="font-label-caps text-label-caps text-primary flex items-center gap-4 group" href="#">
            READ THE JOURNAL
            <ArrowRight className="group-hover:translate-x-2 transition-transform w-5 h-5" />
          </a>
        </motion.div>
        <div className="md:col-span-6 order-1 md:order-2 mb-12 md:mb-0">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary"></div>
            <img 
              className="w-full aspect-[4/5] object-cover" 
              alt="Macro detail of Romanian weaving texture"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoCTqEqc2btcCHO0Fo1EBfyaDyBcdJdzeJBz366SsaXU6EysA39tAVqdM7Q0wmVK7NGNWNz41qEUg6O_6Z-xA2quAl7t2bJoLJ5OMqrgL_RHaahdnj2S5pO7BsSMcmRV9To7QDZ3-JprZ-2_Cgr6Ecx60l_EBXdNTleTI99EhiU1ubTiLmKakBb0pInb7PFUDYAgzLtBUGt3Je08hUIlv2sWJ2YxUJzRuecsNoC5fs5iSeTBZHYuQHSG7xDJq_QjVLpqWrB-uC-G0" 
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary"></div>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-outline-variant relative flex justify-center items-center">
        <div className="bg-background px-4 text-outline text-[10px] tracking-[0.5em] font-label-caps">◇ ◈ ◇ ◈ ◇ ◈ ◇</div>
      </div>

      {/* Product Grid */}
      <section className="px-4 md:px-margin py-section-gap">
        <div className="flex justify-between items-end mb-16 border-b-2 border-primary pb-8">
          <h2 className="font-display-xl text-headline-lg text-primary uppercase">New Arrivals</h2>
          <span className="font-label-caps text-label-caps text-secondary mb-2">01 — 04</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter">
          {[
            { id: 1, name: "BASALT HOODIE", price: "€245", tag: "ARCHIVAL SERIES", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5dlZ702P8Mz97bPJvcoU3DMkygnMp0jW47q9VskXhG5mlKzw0dJ2bYroh_blWvJDxaKEzBZnwfI_1oDIZ9EBXI8M3a4M25amNvhrdW6seAY5l47ojCAP2G8AghilAdj9NVS0FlMGx64x6trvd9kw1csEWHmfBQ11L_f3BBdQZnlEi62bWFsupUe6Vw-HSol5N_pSSqRc9J159ZiYKm5vRePHc3LaMH9fq3VgDKM66_lK2iIXcOHt7McF1U7d0vZusuawdvG58zfI" },
            { id: 2, name: "COLUMN VEST", price: "€180", tag: "HAND-STITCHED", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDo8fJur1YysqPTXRGWYG1GOK0nQHxp-aX_c1dbMHcVCHxmLU7FUZEOxEA-nITPbHTPjlwOayulKTnuq6zLMHGOk2AZnFfRfTZFA7cQlLR_TozyFN1QL7YK9w4TLq_vQfdRFmDQdAIq_ZCOWnqznS3aESo2xF1VGuM_e4SHi-mIqYT_pqttjTbGX96lkVY82Pwl1IKVNmiWA6r4VAnzTyd_zZf_GhS7OKh9ycBpdPm5jmdlUWD_9i6IcpqD9_fd9NQy7LZJRUGoVgQ" },
            { id: 3, name: "CRAFT TOTE", price: "€420", tag: "VEGETABLE TANNED", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqLukPUQwBmr_lFncMhU-HIT5Yzwzi55THwPmEXebRWjQHcu7Nuz8xsUAvUIyBQPk3DRoc8maj-X7RqBQKvpimtXd_ty6onUnw43q-RrpkFmqQs-5UikBa1dju0Cd4z3Lm-SqmQKegExTyVCWxHaL6Fpb-kw-IDq1h5Lxks7J1emInEfS1jvTYEtRVPcwYA1twt1X5fV7TJlHZ-CfXi7aCaFsacloge1LNcbM5rTLDKs3_U7VFEZZeai61DF3zTsqQfO7OPwKzLAA" },
            { id: 4, name: "IA TROUSER", price: "€310", tag: "TAILORED FIT", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAs0sAaI7y9ZeItvi21BbLVy2w0lXEX3xUxl2ETVQQGyP_Ri4gQQyFavPbIfFqPsGaD-v-giP5Bi0Rg25Up4p8tLP_8Gp6ZUHQFlPLKMY7ShHJsQ2M5LogWYy-lv_D4bxxpMfa6gbi4FeDEq0KM9LgiuA_4bKSPfcah9Il9tNHQeCPWyno3sZImurcqHrs57o-hfxS63iiZ4yt6yUAO5EG6n4ORjW0IQWsmKLByas1Saz0dkFksN52PsPfv6spLv1HQBrfFTjI9cp0" },
          ].map((prod) => (
            <motion.div 
              key={prod.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: prod.id * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden mb-6">
                <img className="w-full aspect-[0.75] object-cover group-hover:scale-105 transition-transform duration-500" src={prod.img} alt={prod.name} />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-surface text-primary font-label-caps text-label-caps px-6 py-3">VIEW DETAIL</span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-label-caps text-label-caps text-primary mb-1">{prod.name}</h3>
                  <p className="font-body-md text-secondary text-sm">{prod.tag}</p>
                </div>
                <span className="font-label-caps text-label-caps text-primary">{prod.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Craftsmanship Section */}
      <div className="w-full h-px bg-outline-variant relative flex justify-center items-center">
        <div className="bg-background px-4 text-outline text-[10px] tracking-[0.5em] font-label-caps">× + × + × + ×</div>
      </div>
      <section className="bg-primary text-on-primary py-section-gap relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 ia-pattern"></div>
        <div className="px-4 md:px-margin relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <div className="md:col-span-5">
              <h2 className="font-display-xl text-headline-lg text-primary-fixed mb-12 leading-tight">The Geometry of Protection</h2>
              <p className="font-body-lg text-body-lg text-on-primary-fixed-variant mb-8">
                Our embroidery isn't merely decorative. Each rhombus, cross, and star is a character in a forgotten language, designed centuries ago to protect the wearer and signal their lineage.
              </p>
              <p className="font-body-md text-body-md text-primary-fixed-dim/80 mb-12">
                At VATRA, we collaborate with local artisans to decode these motifs, translating their mathematical precision into digital embroidery patterns that retain the soul of the original handwork.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-12 border-t border-on-primary-fixed-variant">
                <div>
                  <span className="block font-headline-md text-headline-md text-on-primary-fixed-variant mb-2">100%</span>
                  <span className="font-label-caps text-label-caps uppercase text-primary-fixed-dim">Local Wool</span>
                </div>
                <div>
                  <span className="block font-headline-md text-headline-md text-on-primary-fixed-variant mb-2">48h</span>
                  <span className="font-label-caps text-label-caps uppercase text-primary-fixed-dim">Stitch Time</span>
                </div>
              </div>
            </div>
            <div className="md:col-start-7 md:col-span-6 grid grid-cols-2 gap-4">
              <img 
                className="w-full aspect-square object-cover" 
                alt="Close-up needlework detail"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfiucfn83DdyrsvXXDz3NiL4mtIQGmxBr0xqNey5xucsglj24CS7y5KRZ20BKmyJdw2eoOucWcu3XCiec7dmMOH6e-kmYc3LS7SzZhw2Pxzp-5z6M9JjqLkE9V4ZNLUV9Kxn2TvcxPAjFlzCl1Xrw_Jz6fuWudr90sZLjOj3VXWixXe9g2I6PwBtzgvFoLt4asR581z9jO-nq9xu3WKQWxwzqGlLUz0KL7oxOgFI0ksXKA4sBXOGmsfWlRTwz--22m3oGo2yMFG7I" 
              />
              <img 
                className="w-full aspect-square object-cover mt-12" 
                alt="Geometric stitch work on hoodie"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC027HyKdAaKMegYCnf24TeUAJ9HjrS2yw3pPjlLuR2nNmYmwtWnMYRGh5djD4abo9eEYFNxuH9wWSvj4Wz4ROdStpconUNqG8X75O8vgpaZeVJZ94vQys_3--YOewItK1P4tzxGlsmKeJaG-0OkxsNGaQWXuDgRnsLIn-eP67e9OFtFOkagrITXkqzvBzxIfJAxHlJfs1n81s9qogx42u3z7mpJlj-RE2tzklvGU5XE6vo6afyt1pw-KN_S0mHFHX0BKYmz8gX-tk" 
              />
            </div>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-outline-variant relative flex justify-center items-center">
        <div className="bg-background px-4 text-outline text-[10px] tracking-[0.5em] font-label-caps whitespace-nowrap">◇ ◈ ◇ ◈ ◇ ◈ ◇</div>
      </div>

      {/* Featured Collection Horizontal Scroll */}
      <section className="px-4 md:px-margin py-section-gap bg-surface-container-low">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <span className="font-label-caps text-label-caps text-on-primary-fixed-variant uppercase block mb-4">Curated Selection</span>
            <h2 className="font-display-xl text-headline-lg text-primary uppercase">Featured Collection</h2>
          </div>
          <div className="flex gap-4">
            <button className="w-12 h-12 border border-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors cursor-pointer">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 border border-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors cursor-pointer">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="flex gap-gutter overflow-x-auto no-scrollbar pb-8 snap-x">
          {[
            { name: "ANCESTRAL BOMBER", price: "€580", tag: "LIMITED EDITION", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkb9QJhfiGkrflEdS4QAEdnmE2UTL041FUs6oeDUXkdvgJLm9XByyV-GQDBHZP-XhwC19YNRzqFOlz_Re6uAM-ChFbNn9_5xUp5BM38JCipbBdKFDvwXKu3ylpUy8gwt3JAKAd-9EaaeHt59B4qoFb4qKcGAkS2dNu5s2JO9FaBJGpFiMjCbbhe4NxAAPDvrl5hDnx-xU1gpjV2E-M6vZD6S4zgT-yS8mEzs6ZJ_R_zar7DeE_aGGideVk2HN20wwU-1EDiV_nXQE" },
            { name: "HERITAGE KNIT", price: "€340", tag: "MERINO WOOL", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAs0sAaI7y9ZeItvi21BbLVy2w0lXEX3xUxl2ETVQQGyP_Ri4gQQyFavPbIfFqPsGaD-v-giP5Bi0Rg25Up4p8tLP_8Gp6ZUHQFlPLKMY7ShHJsQ2M5LogWYy-lv_D4bxxpMfa6gbi4FeDEq0KM9LgiuA_4bKSPfcah9Il9tNHQeCPWyno3sZImurcqHrs57o-hfxS63iiZ4yt6yUAO5EG6n4ORjW0IQWsmKLByas1Saz0dkFksN52PsPfv6spLv1HQBrfFTjI9cp0" },
            { name: "ETHOS VEST", price: "€295", tag: "ARCHIVAL COLLECTION", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5dlZ702P8Mz97bPJvcoU3DMkygnMp0jW47q9VskXhG5mlKzw0dJ2bYroh_blWvJDxaKEzBZnwfI_1oDIZ9EBXI8M3a4M25amNvhrdW6seAY5l47ojCAP2G8AghilAdj9NVS0FlMGx64x6trvd9kw1csEWHmfBQ11L_f3BBdQZnlEi62bWFsupUe6Vw-HSol5N_pSSqRc9J159ZiYKm5vRePHc3LaMH9fq3VgDKM66_lK2iIXcOHt7McF1U7d0vZusuawdvG58zfI" },
          ].map((item, idx) => (
            <div key={idx} className="min-w-[300px] md:min-w-[400px] snap-start group">
              <div className="relative overflow-hidden mb-6 bg-surface-container">
                <img className="w-full aspect-[4/5] object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700" src={item.img} alt={item.name} />
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform bg-primary/90">
                  <button className="w-full text-on-primary font-label-caps text-label-caps cursor-pointer">QUICK ADD</button>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-label-caps text-label-caps text-primary">{item.name}</h3>
                  <p className="font-body-md text-secondary text-sm">{item.tag}</p>
                </div>
                <span className="font-label-caps text-label-caps text-primary">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Journal */}
      <section className="bg-background py-section-gap px-4 md:px-margin border-t border-outline-variant">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="font-label-caps text-label-caps text-primary uppercase block mb-4">Editorial</span>
            <h2 className="font-display-xl text-headline-lg text-primary uppercase">The Journal</h2>
          </div>
          <a className="font-label-caps text-label-caps text-primary flex items-center gap-2 group border-b border-primary pb-1" href="#">
            READ THE FULL ARCHIVE
            <ArrowRight className="group-hover:translate-x-1 transition-transform w-5 h-5" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {[
            { title: "The Symbolism of the Solar Disc", category: "Heritage & Symbols", desc: "Exploring the cosmic protection woven into every circle. A journey through the pre-Christian roots.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsGGMqjL0hrJ_fcwgKnvulJCRGsjoNKwqR2z841fL-LP8if_PnTMWgNv064e7sjlB3rqJ2db41G9w_6gldPAd8anAgHwmHYSUqgnuZwDMu5sayGWMB11NPE6i31ZladMS2yfw1RfFk_kTjk3w0RHIzw-4xI0IClrKAeyiqMAqmxo95zxd8xDenbwpm-5rvGtrb-aaMfq3QKOjgwse-m3Kwc02l7YoYpwU9gtsCvyqArNUsAY9nPwkjh58Vu27lXAyNQjRu72hFUq4" },
            { title: "Mastering the Counted Thread", category: "The Craft", desc: "Precision as a form of meditation. How our master embroiderers maintain mathematical logic.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD43Eq6Q3AxZg6GgHV7-zxSNbG4qL_fPo1TwUkut0_Akp6aQMf5TxF7xBEkl9INdusqhQza1uwpoaEmEI8tFMqEbfzok5dfGHuQyEckYlRjaoGTw6xeay0rqgkGdc8JWIf0NlP5GG5mDigdwjHwjWmXBAX7paZkadLE5mapkxUtqw0zadNGJXbDoyuyCTDSCg1DeXYfPy2sJZzczNGy5Ry5q5nRHoDopUbm4WVRnzKENRcWMOdsV3uY3WK94OF612vNojTFWg2t41c" }
          ].map((story, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-8">
                <img className="w-full aspect-[16/9] object-cover group-hover:scale-105 transition-transform duration-700" src={story.img} alt={story.title} />
              </div>
              <span className="font-label-caps text-label-caps text-secondary uppercase block mb-3">{story.category}</span>
              <h3 className="font-headline-md text-headline-md text-primary mb-4 leading-tight group-hover:text-primary-container transition-colors">{story.title}</h3>
              <p className="font-body-md text-on-surface-variant max-w-lg mb-6">{story.desc}</p>
              <span className="font-label-caps text-label-caps text-primary flex items-center gap-2">
                READ STORY <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface border-t border-outline-variant grid grid-cols-1 md:grid-cols-12 gap-gutter px-4 md:px-margin py-section-gap w-full">
        <div className="md:col-span-4">
          <div className="font-headline-lg text-headline-lg font-black text-primary mb-8">VATRA</div>
          <p className="font-body-md text-body-md text-secondary max-w-xs">
            A bridge between what was and what will be. Romanian heritage redefined through the lens of modern streetwear.
          </p>
        </div>
        <div className="md:col-span-2">
          <h4 className="font-label-caps text-label-caps text-primary mb-6">EXPLORE</h4>
          <ul className="flex flex-col gap-4">
            {["Atelier", "Provenance", "Shipping", "Journal", "Privacy"].map(link => (
              <li key={link}><a className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors" href="#">{link}</a></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h4 className="font-label-caps text-label-caps text-primary mb-6">SOCIAL</h4>
          <ul className="flex flex-col gap-4">
            {["Instagram", "Behance", "Twitter"].map(link => (
              <li key={link}><a className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors" href="#">{link}</a></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <h4 className="font-label-caps text-label-caps text-primary mb-6">NEWSLETTER</h4>
          <div className="flex border-b border-primary py-2 group">
            <input className="bg-transparent border-none focus:ring-0 w-full font-label-caps text-label-caps outline-none" placeholder="ENTER YOUR EMAIL" type="email" />
            <button className="text-primary hover:translate-x-1 transition-transform cursor-pointer">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="md:col-span-12 mt-12 pt-12 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center opacity-80 hover:opacity-100 transition-opacity">
          <p className="font-label-caps text-label-caps text-secondary">© 2024 VATRA ROMANIA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-6 md:mt-0">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <Star className="w-4 h-4 text-primary fill-primary" />
            <Star className="w-4 h-4 text-primary fill-primary" />
          </div>
        </div>
      </footer>
    </div>
  );
}
