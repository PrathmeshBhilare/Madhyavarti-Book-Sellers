import { useEffect, useMemo, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  AtSign,
  BookOpen,
  Building2,
  ExternalLink,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BookCard } from '@/components/catalogue/BookCard'
import { StationeryCard } from '@/components/catalogue/StationeryCard'
import { PageMeta } from '@/components/common/PageMeta'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/primitives'
import { DEMO_STORE_SETTINGS } from '@/data/seedData'
import { cn } from '@/lib/utils'
import { catalogueService } from '@/services/catalogueService'

gsap.registerPlugin(ScrollTrigger)

const EXAM_TABS = [
  { key: 'all', label: 'All Competitive' },
  { key: 'upsc', label: 'UPSC' },
  { key: 'mpsc', label: 'MPSC' },
  { key: 'ssc', label: 'SSC & Banking' },
] as const

type ExamTabKey = (typeof EXAM_TABS)[number]['key']

const STORE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Near+Dahiwadi+Chowk+Pusegaon+Road+Vaduj+Satara+415506'

export function HomePage() {
  const [activeExamTab, setActiveExamTab] = useState<ExamTabKey>('all')
  const pageRef = useRef<HTMLDivElement>(null)
  const examGridRef = useRef<HTMLDivElement>(null)

  const catalogueQuery = useQuery({
    queryKey: ['books', 'homepage-catalogue'],
    queryFn: () => catalogueService.listBooks({ pageSize: 40 }),
  })

  const allItems = useMemo(
    () => catalogueQuery.data?.items ?? [],
    [catalogueQuery.data?.items],
  )

  const competitiveBooks = useMemo(() => {
    const compSlugs = ['upsc', 'mpsc', 'ssc', 'banking', 'railway-exams', 'competitive-exams']
    const pool = allItems.filter(
      (b) => b.productType === 'book' && !b.isSecondHand && compSlugs.includes(b.categorySlug),
    )
    if (activeExamTab === 'all') return pool.slice(0, 4)
    if (activeExamTab === 'ssc') {
      return pool.filter((b) => ['ssc', 'banking', 'railway-exams'].includes(b.categorySlug)).slice(0, 4)
    }
    return pool.filter((b) => b.categorySlug === activeExamTab).slice(0, 4)
  }, [activeExamTab, allItems])

  const academicBooks = useMemo(
    () =>
      allItems
        .filter(
          (b) =>
            b.productType === 'book' &&
            !b.isSecondHand &&
            ['school-books', 'college-books'].includes(b.categorySlug),
        )
        .slice(0, 4),
    [allItems],
  )

  const stationeryItems = useMemo(
    () => allItems.filter((b) => b.productType === 'stationery').slice(0, 3),
    [allItems],
  )

  const secondHandBooks = useMemo(
    () => allItems.filter((b) => b.isSecondHand).slice(0, 3),
    [allItems],
  )

  const marathiBooks = useMemo(
    () => allItems.filter((b) => b.categorySlug === 'marathi-books').slice(0, 2),
    [allItems],
  )

  const newArrivals = useMemo(
    () =>
      allItems
        .filter((b) => b.isNewArrival && b.productType === 'book' && !b.isSecondHand)
        .slice(0, 3),
    [allItems],
  )

  // Calibrated GSAP Hero & ScrollTrigger Editorial Choreography
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !pageRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-item', {
        y: 16,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      gsap.from('.gsap-hero-photo', {
        scale: 1.035,
        opacity: 0,
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })

      gsap.utils.toArray<HTMLElement>('.gsap-section').forEach((section) => {
        gsap.from(section, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  // Smooth GSAP card stagger when filtering Competitive Exam tabs
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !examGridRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.gsap-exam-card', {
        y: 10,
        opacity: 0,
        duration: 0.38,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
    }, examGridRef)

    return () => ctx.revert()
  }, [activeExamTab])

  return (
    <div ref={pageRef}>
      <PageMeta
        title="Books & Stationery in Vaduj, Satara"
        description="Madhyavarti Book Sellers, Vaduj (Satara). Explore school & college books, UPSC & MPSC competitive guides, Marathi literature, second-hand books, and stationery."
      />

      {/* =================================================================== */}
      {/* 1. EDITORIAL HERO — INDEPENDENTLY ART-DIRECTED FOR DESKTOP & MOBILE */}
      {/* =================================================================== */}
      <section className="border-b border-stone bg-parchment">
        {/* Desktop Editorial Hero */}
        <div className="editorial-container hidden py-14 lg:grid lg:grid-cols-12 lg:items-center lg:gap-14 xl:py-20">
          <div className="lg:col-span-7">
            <div className="gsap-hero-item mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-brass" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-burgundy">
                Madhyavarti Book Sellers · Vaduj, Satara
              </span>
            </div>

            <h1 className="gsap-hero-item font-serif text-[3.35rem] font-medium leading-[1.04] tracking-tight text-forest xl:text-[4rem]">
              Books That Inspire
              <br />
              <span className="italic font-normal text-charcoal">Every Journey.</span>
            </h1>

            <p className="gsap-hero-item font-marathi mt-5 text-lg font-medium text-charcoal/90">
              शालेय, महाविद्यालयीन, स्पर्धा परीक्षा पुस्तके व दर्जेदार स्टेशनरी
            </p>

            <p className="gsap-hero-item mt-3 max-w-xl text-base leading-relaxed text-warm-grey">
              Explore educational books, competitive exam guides, Marathi literature and stationery —
              all in one place.
            </p>

            <div className="gsap-hero-item mt-8 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="group">
                <Link to="/books">
                  <span>Explore Books</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-forest/35 text-forest hover:border-forest hover:bg-forest hover:text-ivory"
              >
                <Link to="/stationery">Shop Stationery</Link>
              </Button>
            </div>

            <div className="gsap-hero-item mt-9 flex items-center gap-6 border-t border-stone pt-5 text-xs text-warm-grey">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-forest" />
                Near Dahiwadi Chowk, Pusegaon Road, Vaduj
              </span>
              <a
                href="tel:7397860548"
                className="inline-flex items-center gap-1.5 font-semibold text-charcoal hover:text-forest"
              >
                <Phone className="h-3.5 w-3.5 text-forest" />
                {DEMO_STORE_SETTINGS.supportPhone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="gsap-hero-photo relative">
              <div className="overflow-hidden rounded-2xl editorial-photo-shadow">
                <img
                  src="/images/hero-still-life.jpg"
                  alt="Clothbound books and brass bookmark in natural daylight"
                  width={600}
                  height={800}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-1 text-[11px] font-medium uppercase tracking-[0.14em] text-warm-grey">
                <span>Heritage Modern Edition</span>
                <span className="text-brass-ink">Vaduj · Maharashtra</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Editorial Hero (Purpose-built for 360px–430px) */}
        <div className="lg:hidden">
          <div className="px-4 pt-4">
            <div className="gsap-hero-photo overflow-hidden rounded-2xl editorial-photo-shadow">
              <img
                src="/images/hero-still-life.jpg"
                alt="Curated hardcover books and reading journal"
                width={600}
                height={400}
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
          </div>
          <div className="px-4 py-6">
            <p className="gsap-hero-item text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
              Madhyavarti Book Sellers · Vaduj
            </p>
            <h1 className="gsap-hero-item mt-2 font-serif text-[2.25rem] font-medium leading-[1.08] text-forest sm:text-4xl">
              Books That Inspire <span className="italic font-normal text-charcoal">Every Journey.</span>
            </h1>
            <p className="gsap-hero-item mt-2.5 text-sm leading-relaxed text-warm-grey">
              Explore educational books, competitive exam guides, Marathi literature and stationery —
              all in one place.
            </p>
            <div className="gsap-hero-item mt-5 grid grid-cols-2 gap-3">
              <Button asChild className="h-11 w-full">
                <Link to="/books">Explore Books</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 w-full border-forest/35 text-forest"
              >
                <Link to="/stationery">Shop Stationery</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. RESTRAINED SHOPPING BENEFITS STRIP                               */}
      {/* =================================================================== */}
      <section className="border-b border-stone bg-ivory">
        <div className="editorial-container grid grid-cols-2 divide-stone sm:grid-cols-4 sm:divide-x">
          <div className="flex items-start gap-3 py-5 pr-3 sm:px-4 sm:first:pl-0">
            <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <div>
              <p className="text-xs font-semibold text-charcoal sm:text-sm">Convenient Shopping</p>
              <p className="mt-0.5 text-[11px] text-warm-grey">Books &amp; stationery in one place</p>
            </div>
          </div>
          <div className="flex items-start gap-3 py-5 pl-3 sm:px-4">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <div>
              <p className="text-xs font-semibold text-charcoal sm:text-sm">Secure Payments</p>
              <p className="mt-0.5 text-[11px] text-warm-grey">Verified online checkout</p>
            </div>
          </div>
          <div className="flex items-start gap-3 border-t border-stone py-5 pr-3 sm:border-t-0 sm:px-4">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <div>
              <p className="text-xs font-semibold text-charcoal sm:text-sm">Wide Book Selection</p>
              <p className="mt-0.5 text-[11px] text-warm-grey">Academic, exams &amp; Marathi</p>
            </div>
          </div>
          <div className="flex items-start gap-3 border-t border-stone py-5 pl-3 sm:border-t-0 sm:px-4 sm:last:pr-0">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <div>
              <p className="text-xs font-semibold text-charcoal sm:text-sm">Visit Our Store</p>
              <p className="mt-0.5 text-[11px] text-warm-grey">Dahiwadi Chowk, Vaduj</p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. SHOP BY CATEGORY — EDITORIAL ASYMMETRIC COMPOSITION              */}
      {/* =================================================================== */}
      <section className="gsap-section editorial-container py-12 lg:py-16">
        <div className="mb-8 flex items-end justify-between border-b border-stone pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
              Curated Departments
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/categories"
            className="text-xs font-medium text-forest underline decoration-brass underline-offset-4 hover:text-burgundy sm:text-sm"
          >
            View All Departments →
          </Link>
        </div>

        {/* Desktop Asymmetric Editorial Grid */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-6">
          {/* Left Lead Feature: Competitive Exams */}
          <Link
            to="/category/competitive-exams"
            className="group relative col-span-5 flex flex-col overflow-hidden rounded-2xl border border-stone bg-ivory transition-shadow duration-300 hover:shadow-[0_18px_40px_-22px_rgba(38,60,50,0.22)]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src="/images/cat-competitive.jpg"
                alt="Competitive examination study books"
                loading="lazy"
                width={600}
                height={450}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-burgundy">
                  UPSC · MPSC · SSC · Banking · Railway
                </span>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-charcoal group-hover:text-forest">
                  Competitive Exams
                </h3>
                <p className="mt-2 text-sm text-warm-grey">
                  Standard syllabus references, state commission books, and quantitative guides.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest">
                Browse Exam Editions{' '}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Center Stacked Pair: School/College + Stationery */}
          <div className="col-span-4 flex flex-col gap-6">
            <Link
              to="/category/school-books"
              className="group grid flex-1 grid-cols-5 overflow-hidden rounded-2xl border border-stone bg-ivory transition-shadow duration-300 hover:shadow-[0_18px_40px_-22px_rgba(38,60,50,0.22)]"
            >
              <div className="col-span-2 overflow-hidden">
                <img
                  src="/images/cat-academic.jpg"
                  alt="School and college textbooks"
                  loading="lazy"
                  width={320}
                  height={280}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="col-span-3 flex flex-col justify-center p-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brass-ink">
                  Academic
                </span>
                <h3 className="mt-1 font-serif text-xl font-medium text-charcoal group-hover:text-forest">
                  School &amp; College Books
                </h3>
                <p className="mt-1.5 text-xs text-warm-grey">
                  State Board, NCERT, Arts, Commerce &amp; Science volumes.
                </p>
              </div>
            </Link>

            <Link
              to="/stationery"
              className="group grid flex-1 grid-cols-5 overflow-hidden rounded-2xl border border-stone bg-ivory transition-shadow duration-300 hover:shadow-[0_18px_40px_-22px_rgba(38,60,50,0.22)]"
            >
              <div className="col-span-2 overflow-hidden">
                <img
                  src="/images/cat-stationery.jpg"
                  alt="Notebooks, pens, and academic stationery"
                  loading="lazy"
                  width={320}
                  height={280}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="col-span-3 flex flex-col justify-center p-5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-forest">
                  Desk &amp; Classroom
                </span>
                <h3 className="mt-1 font-serif text-xl font-medium text-charcoal group-hover:text-forest">
                  Stationery
                </h3>
                <p className="mt-1.5 text-xs text-warm-grey">
                  Notebooks, long registers, pens, geometry &amp; art supplies.
                </p>
              </div>
            </Link>
          </div>

          {/* Right Column: Second-hand & Marathi Literary */}
          <div className="col-span-3 flex flex-col justify-between overflow-hidden rounded-2xl border border-stone bg-ivory">
            <Link to="/second-hand" className="group block overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/cat-secondhand.jpg"
                  alt="Pre-owned and classic literary bookshelves"
                  loading="lazy"
                  width={400}
                  height={300}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 pb-3">
                <h3 className="font-serif text-xl font-medium text-charcoal group-hover:text-forest">
                  Second-hand Books
                </h3>
                <p className="mt-1 text-xs text-warm-grey">
                  Graded pre-owned editions at accessible prices.
                </p>
              </div>
            </Link>

            <div className="border-t border-stone px-5 py-4">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-grey">
                More Departments
              </p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/category/marathi-books"
                    className="flex items-center justify-between font-medium text-charcoal hover:text-forest"
                  >
                    <span>Marathi Books · मराठी</span>
                    <ArrowRight className="h-3.5 w-3.5 text-brass-ink" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/category/college-books"
                    className="flex items-center justify-between font-medium text-charcoal hover:text-forest"
                  >
                    <span>College References</span>
                    <ArrowRight className="h-3.5 w-3.5 text-brass-ink" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/wholesale"
                    className="flex items-center justify-between font-medium text-charcoal hover:text-forest"
                  >
                    <span>Wholesale Supply</span>
                    <ArrowRight className="h-3.5 w-3.5 text-brass-ink" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Mobile Category Composition: Horizontal Scroll Rail + Clean Index */}
        <div className="lg:hidden">
          <div className="flex gap-3.5 overflow-x-auto pb-2 no-scrollbar">
            {[
              {
                to: '/category/competitive-exams',
                title: 'Competitive Exams',
                sub: 'UPSC · MPSC · SSC',
                img: '/images/cat-competitive.jpg',
              },
              {
                to: '/category/school-books',
                title: 'School & College',
                sub: 'Textbooks & Guides',
                img: '/images/cat-academic.jpg',
              },
              {
                to: '/stationery',
                title: 'Stationery',
                sub: 'Notebooks & Pens',
                img: '/images/cat-stationery.jpg',
              },
              {
                to: '/second-hand',
                title: 'Second-hand Books',
                sub: 'Graded Pre-owned',
                img: '/images/cat-secondhand.jpg',
              },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="w-52 shrink-0 overflow-hidden rounded-xl border border-stone bg-ivory"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  width={208}
                  height={156}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-burgundy">
                    {item.sub}
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-medium text-charcoal">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
            <Link to="/category/marathi-books" className="rounded-xl border border-stone bg-ivory px-3.5 py-2.5 font-medium text-charcoal">
              Marathi Books (मराठी)
            </Link>
            <Link to="/category/childrens-books" className="rounded-xl border border-stone bg-ivory px-3.5 py-2.5 font-medium text-charcoal">
              Children&apos;s Books
            </Link>
            <Link to="/category/general-reading" className="rounded-xl border border-stone bg-ivory px-3.5 py-2.5 font-medium text-charcoal">
              General Reading
            </Link>
            <Link to="/wholesale" className="rounded-xl border border-stone bg-ivory px-3.5 py-2.5 font-medium text-charcoal">
              Wholesale Supply
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. COMPETITIVE EXAMINATION COLLECTION                               */}
      {/* =================================================================== */}
      <section className="gsap-section border-y border-stone bg-ivory py-12 lg:py-16">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-4 border-b border-stone pb-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
                UPSC · MPSC · SSC · Banking · Railway
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
                Prepare for What Comes Next.
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {EXAM_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveExamTab(tab.key)}
                  className={cn(
                    'shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer',
                    activeExamTab === tab.key
                      ? 'border-forest bg-forest text-ivory'
                      : 'border-stone bg-parchment/70 text-charcoal hover:border-forest',
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {catalogueQuery.isLoading ? (
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-80 w-full" />
              ))}
            </div>
          ) : (
            <div
              ref={examGridRef}
              className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6"
            >
              {competitiveBooks.map((book) => (
                <BookCard key={book.id} book={book} className="gsap-exam-card" />
              ))}
            </div>
          )}

          <div className="mt-8 flex justify-end">
            <Link
              to="/category/competitive-exams"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-burgundy"
            >
              Explore all competitive exam editions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. SCHOOL & COLLEGE COLLECTION                                      */}
      {/* =================================================================== */}
      <section className="gsap-section editorial-container py-12 lg:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-stone pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass-ink">
              Academic Syllabi
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
              School &amp; College Editions
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-warm-grey">
              Curriculum textbooks, workbooks, and reference volumes for Maharashtra State Board,
              CBSE, and university degree programmes.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Button asChild size="sm" variant="outline">
              <Link to="/category/school-books">School Books</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link to="/category/college-books">College Books</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {academicBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. STATIONERY COLLECTION (DISTINCT FROM BOOK CARDS)                 */}
      {/* =================================================================== */}
      <section className="gsap-section border-y border-stone bg-ivory py-12 lg:py-16">
        <div className="editorial-container">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                Notebooks · Registers · Writing &amp; Art
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
                Stationery Collection
              </h2>
            </div>
            <Link
              to="/stationery"
              className="text-sm font-medium text-forest underline decoration-brass underline-offset-4 hover:text-burgundy"
            >
              Browse All Stationery →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stationeryItems.map((item) => (
              <StationeryCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. SECOND-HAND BOOKS — WARM EDITORIAL CONDITION SHOWCASE            */}
      {/* =================================================================== */}
      <section className="gsap-section editorial-container py-12 lg:py-16">
        <div className="rounded-2xl border border-stone bg-parchment-deep/45 p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-6 border-b border-stone pb-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-brass" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
                  Pre-owned &amp; Inspected
                </span>
              </div>
              <h2 className="mt-1.5 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
                Second-hand Books
              </h2>
              <p className="mt-2 max-w-xl text-sm text-warm-grey">
                Pre-owned academic and competitive books inspected at our Vaduj store and graded
                transparently before listing.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              <Badge variant="brass">Like New</Badge>
              <Badge variant="default">Very Good</Badge>
              <Badge variant="neutral">Good</Badge>
              <Badge variant="outline">Acceptable</Badge>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {secondHandBooks.map((book) => (
              <BookCard key={book.id} book={book} compact />
            ))}
          </div>

          <div className="mt-7 flex justify-end">
            <Button asChild variant="outline">
              <Link to="/second-hand">
                View All Second-hand Books <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 8. MARATHI LITERATURE & NEW ARRIVALS                                */}
      {/* =================================================================== */}
      <section className="gsap-section border-t border-stone bg-ivory py-12 lg:py-16">
        <div className="editorial-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Marathi Literary Spotlight */}
          <div className="rounded-2xl border border-stone bg-parchment/60 p-6 lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
              मराठी साहित्य · Marathi Collection
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-charcoal">
              Timeless Marathi Reads
            </h2>
            <p className="font-marathi mt-2 text-sm text-warm-grey">
              ललित लेखन, चरित्रे, ऐतिहासिक कादंबऱ्या आणि मराठी साहित्यकृतींचा संग्रह.
            </p>

            <div className="mt-6 space-y-4">
              {marathiBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>

            <Link
              to="/category/marathi-books"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:text-burgundy"
            >
              Explore Marathi Books <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* New Arrivals */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-end justify-between border-b border-stone pb-3">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                  <Sparkles className="h-3.5 w-3.5 text-brass" />
                  Fresh on Our Shelves
                </p>
                <h2 className="mt-1 font-serif text-3xl font-medium text-charcoal">
                  New Arrivals
                </h2>
              </div>
              <Link
                to="/new-arrivals"
                className="text-xs font-medium text-forest hover:underline sm:text-sm"
              >
                See all →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5">
              {newArrivals.map((book) => (
                <BookCard key={book.id} book={book} compact />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 9. WHOLESALE ENQUIRY SECTION                                        */}
      {/* =================================================================== */}
      <section className="gsap-section bg-forest py-12 text-ivory lg:py-14">
        <div className="editorial-container flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brass">
              <Building2 className="h-4 w-4" />
              Wholesale Books &amp; Stationery
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-ivory sm:text-4xl">
              Institutional, School &amp; Bulk Orders
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ivory/85 sm:text-base">
              Madhyavarti Book Sellers supplies bulk textbooks, study material, and stationery for
              schools, colleges, coaching institutes, and libraries. Contact our Vaduj store for
              volume requirements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="brass" size="lg">
              <Link to="/wholesale">
                Submit Wholesale Enquiry <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-ivory/40 bg-transparent text-ivory hover:bg-ivory/10 hover:text-ivory"
            >
              <a href="tel:7397860548">Call 7397-860548</a>
            </Button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 10. PHYSICAL BOOKSTORE INTRODUCTION & LOCATION (VADUJ)              */}
      {/* =================================================================== */}
      <section className="gsap-section editorial-container py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 border-t border-stone pt-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
              Established Local Bookstore
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
              Visit Our Bookstore in Vaduj
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-warm-grey sm:text-base">
              Located near Dahiwadi Chowk on Pusegaon Road in Vaduj, Madhyavarti Book Sellers serves
              students, exam aspirants, teachers, and families across Satara district while
              welcoming online orders across India.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-warm-grey">
              Whether you are picking up academic textbooks, comparing competitive exam editions,
              browsing Marathi literature, or sourcing everyday stationery, our store team is glad
              to help.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-stone bg-ivory p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-stone pb-4">
                <div>
                  <p className="font-serif text-2xl font-semibold text-charcoal">
                    Madhyavarti Book Sellers
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-brass-ink">
                    Vaduj · Satara · Maharashtra
                  </p>
                </div>
                <span className="h-8 w-px bg-stone" aria-hidden="true" />
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-grey">
                      Store Address
                    </dt>
                    <dd className="mt-0.5 text-charcoal">{DEMO_STORE_SETTINGS.storeAddress}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-grey">
                      Phone
                    </dt>
                    <dd className="mt-0.5">
                      <a href="tel:7397860548" className="font-semibold text-forest hover:underline">
                        {DEMO_STORE_SETTINGS.supportPhone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <AtSign className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-grey">
                      Instagram
                    </dt>
                    <dd className="mt-0.5 text-charcoal">{DEMO_STORE_SETTINGS.instagramHandle}</dd>
                  </div>
                </div>
              </dl>

              <p className="mt-5 border-t border-stone pt-4 text-xs text-warm-grey">
                Call {DEMO_STORE_SETTINGS.supportPhone} to confirm store hours or in-store stock
                before visiting.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild size="sm">
                  <a href={STORE_MAPS_URL} target="_blank" rel="noreferrer">
                    Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link to="/contact">Send an Enquiry</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
