import React, { useState } from 'react';
import { Sparkles, Check, BookOpen, Paintbrush, FileText, Truck, ExternalLink, Printer } from 'lucide-react';

export default function PricingPlans() {
  const [billingPeriod, setBillingPeriod] = useState<'payg' | 'yearly'>('payg');

  const payAsYouGoPlans = [
    {
      id: 'payg-starter',
      name: 'Bible Bedtime Starter Pack',
      price: '$5',
      badge: 'Start as low as $5',
      description: 'Ideal for trying out bibyBible or crafting 3 personalized faith keepsakes tonight.',
      features: [
        '3 Complete 32-Page Children\'s Bible Storybooks',
        'Up to 15 High-Res AI Storybook Illustrations',
        'Personalized Child Dedication + Memory Verse Page',
        'Bedtime Prayer & 3 Family Talk Questions per Book',
        'Print-Ready 8.5" x 8.5" Amazon KDP & Kindle PDF',
        'Pure Text Bedtime Reader Mode (Saves tokens)'
      ],
      ctaText: 'Get Starter Pack ($5)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/omwhyo?wanted=true',
      popular: false
    },
    {
      id: 'payg-family',
      name: 'Family Faith Library Pack',
      price: '$12',
      badge: 'Best Family Value',
      description: 'Build a treasured shelf of Old & New Testament stories personalized for your kids.',
      features: [
        '10 Complete 32-Page Bible Storybooks (30+ Themes + Custom)',
        'Up to 60 High-Res AI Illustrations (Pixie, Watercolor & 3D)',
        'All 3 Age Tiers: Ages 3–5, Ages 4–8 & Ages 9–12',
        'Standalone Magic Bible Canvas for Custom Scripture Scenes',
        'Full 32-Page Formatted Ebook + Kindle Edition PDF',
        'Personal & Family Gift Rights'
      ],
      ctaText: 'Get Family Library ($12)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/eabtq?wanted=true',
      popular: true
    },
    {
      id: 'payg-print',
      name: 'Printed Heirloom Hardcover',
      price: '$29.99',
      badge: 'Printed & Shipped to Door',
      description: 'We format, bind in vibrant color, and deliver a physical hardcover Bible keepsake to your door.',
      features: [
        '1 Physical 32-Page Casewrap Hardcover Storybook',
        'Full Vivid Color Printing on Premium 80# Satin Paper',
        'Personalized Dedication, Memory Verse & Bedtime Prayer',
        'Includes Instant Digital 32-Page Kindle & Tablet PDF',
        'Direct tracking & worldwide doorstep fulfillment',
        'An unforgettable Christian gift for birthdays & dedications'
      ],
      ctaText: 'Order Printed Book ($29.99)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/qnzyay?wanted=true',
      popular: false,
      isPhysicalPrint: true
    }
  ];

  const yearlyPlans = [
    {
      id: 'yearly-lambs',
      name: 'Little Lambs Pass',
      price: '$29',
      period: '/year ($2.41/mo)',
      badge: 'Yearly Family Value',
      description: 'Anchor your family’s nightly bedtime routine in God’s Word all year long.',
      features: [
        'Unlimited 12-Chapter Children\'s Bible Bedtime Stories',
        '50 High-Res AI Studio Illustrations per year',
        'Fast Pure Text Bedtime Reader Mode (Preserves tokens)',
        'Memory Verses, Prayers & Personalized Dedications',
        'Clean Tablet & Mobile Reader PDFs'
      ],
      ctaText: 'Choose Little Lambs ($29/yr)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/tocpxc?wanted=true',
      popular: false
    },
    {
      id: 'yearly-studio',
      name: 'Family Bible Studio',
      price: '$69',
      period: '/year ($5.75/mo)',
      badge: 'Most Popular for Homes & Homeschools',
      description: 'The complete digital publishing studio for Christian parents, grandparents & homeschoolers.',
      features: [
        'Unlimited 12-Chapter Bible Storybooks across all 3 Age Tiers',
        '300 High-Res AI Illustrations per year (All 3 Art Styles)',
        '32-Page Amazon KDP & Print-Ready PDF Generator',
        'Standalone Magic Bible Canvas Studio',
        '15% Discount on all Physical Hardcover & Paperback Orders'
      ],
      ctaText: 'Get Family Studio ($69/yr)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/jlcwbd?wanted=true',
      popular: true
    },
    {
      id: 'yearly-ministry',
      name: 'Ministry, Teacher & Publisher',
      price: '$119',
      period: '/year ($9.91/mo)',
      badge: 'Sunday School & Commercial KDP',
      description: 'Built for Sunday school teachers, children’s ministries, and faith authors publishing to Amazon KDP.',
      features: [
        'Unlimited Stories + 1,000 High-Res AI Illustrations/year',
        'Priority Generation Pipeline',
        '1 FREE Printed Hardcover Bible Book shipped to your door per year',
        'Full Classroom, Ministry & Commercial Publishing Rights (Amazon KDP/Etsy)',
        'Direct Access to Raw High-Res Illustration Files'
      ],
      ctaText: 'Get Ministry & Publisher ($119/yr)',
      gumroadUrl: 'https://csaonlineshop.gumroad.com/l/brpaqv?wanted=true',
      popular: false
    }
  ];

  const activePlans = billingPeriod === 'payg' ? payAsYouGoPlans : yearlyPlans;

  return (
    <section id="pricing" className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          Flexible Plans for Families, Grandparents & Sunday Schools
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-amber-950 font-fredoka tracking-tight mb-4">
          Start as Low as $5, Pay As You Go, or Go Yearly
        </h2>
        <p className="text-stone-600 text-base sm:text-lg">
          Create a faith-filled bedtime book to read on your tablet tonight, print at home, or order a physical hardcover keepsake shipped straight to your doorstep.
        </p>

        <div className="inline-flex items-center p-1.5 mt-8 bg-amber-100/70 rounded-2xl border border-amber-200">
          <button
            onClick={() => setBillingPeriod('payg')}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
              billingPeriod === 'payg' ? 'bg-amber-500 text-white shadow-md' : 'text-amber-950 hover:text-amber-800'
            }`}
          >
            Pay As You Go (Starts $5)
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
              billingPeriod === 'yearly' ? 'bg-amber-500 text-white shadow-md' : 'text-amber-950 hover:text-amber-800'
            }`}
          >
            Yearly Passes (Save up to 40%)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
        {activePlans.map((plan) => (
          <div
            key={plan.id}
            className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
              plan.popular
                ? 'bg-gradient-to-b from-amber-50 to-orange-50/50 border-2 border-amber-400 shadow-xl scale-[1.02]'
                : (plan as any).isPhysicalPrint
                ? 'bg-stone-900 text-white border-2 border-stone-800 shadow-xl'
                : 'bg-white border border-amber-100 shadow-sm hover:shadow-md'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-black uppercase tracking-wider shadow-md">
                ⭐ Most Popular Choice
              </div>
            )}

            <div>
              <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${(plan as any).isPhysicalPrint ? 'bg-amber-400/20 text-amber-300' : 'bg-amber-100/80 text-amber-900'}`}>
                {plan.badge}
              </div>

              <h3 className={`text-2xl font-black font-fredoka mb-2 ${(plan as any).isPhysicalPrint ? 'text-white' : 'text-amber-950'}`}>
                {plan.name}
              </h3>

              <p className={`text-xs sm:text-sm mb-6 ${(plan as any).isPhysicalPrint ? 'text-stone-300' : 'text-stone-600'}`}>
                {plan.description}
              </p>

              <div className="mb-6 flex items-baseline gap-1">
                <span className={`text-4xl sm:text-5xl font-black ${(plan as any).isPhysicalPrint ? 'text-white' : 'text-amber-950'}`}>
                  {plan.price}
                </span>
                {(plan as any).period && (
                  <span className={`text-xs font-semibold ${(plan as any).isPhysicalPrint ? 'text-stone-400' : 'text-stone-500'}`}>
                    {(plan as any).period}
                  </span>
                )}
              </div>

              <ul className="space-y-3 mb-8 text-sm">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${(plan as any).isPhysicalPrint ? 'text-amber-400' : 'text-amber-600'}`} />
                    <span className={(plan as any).isPhysicalPrint ? 'text-stone-200' : 'text-stone-700 font-medium'}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a
                href={plan.gumroadUrl}
                target="_blank"
                rel="noreferrer"
                className={`gumroad-button w-full py-4 px-6 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
                  plan.popular
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-amber-500/30'
                    : (plan as any).isPhysicalPrint
                    ? 'bg-amber-400 hover:bg-amber-300 text-stone-950 font-black'
                    : 'bg-stone-900 hover:bg-black text-white'
                }`}
              >
                {(plan as any).isPhysicalPrint ? <Printer className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                <span>{plan.ctaText}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </a>
              <p className={`text-[11px] text-center mt-2.5 ${(plan as any).isPhysicalPrint ? 'text-stone-400' : 'text-stone-500'}`}>
                Instant digital unlock • Secure Checkout
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 3 Ways to Create */}
      <div className="bg-gradient-to-br from-amber-50/70 via-white to-orange-50/50 rounded-3xl p-8 sm:p-10 border border-amber-100 shadow-sm mb-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h3 className="text-2xl sm:text-3xl font-extrabold font-fredoka text-amber-950 mb-2">
            3 Ways to Create in bibyBible
          </h3>
          <p className="text-sm text-stone-600">
            Craft complete 32-page illustrated books, paint standalone Bible art scenes, or read pure text bedtime devotions to preserve tokens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold font-fredoka text-amber-950 mb-2">1. Complete 32-Page Bible Storybook</h4>
            <p className="text-xs text-stone-600 leading-relaxed mb-3">
              12 chapters with 2-line pacing, Memory Verse page, Personalized Dedication, Bedtime Prayer & Discussion Questions — formatted for Kindle, home printing & Amazon KDP.
            </p>
            <div className="text-xs font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-lg inline-block">
              Best for: Keepsakes, Baptisms & Gifts
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4">
              <Paintbrush className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold font-fredoka text-amber-950 mb-2">2. Magic Bible Canvas (Art Only)</h4>
            <p className="text-xs text-stone-600 leading-relaxed mb-3">
              Illustrate any Bible scene on demand for Sunday school lessons, nursery walls, or family crafts in Pixie, Watercolor, or 3D style.
            </p>
            <div className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg inline-block">
              Best for: Sunday School & Visual Teaching
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-amber-100 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold font-fredoka text-amber-950 mb-2">3. Pure Text Bedtime Reader</h4>
            <p className="text-xs text-stone-600 leading-relaxed mb-3">
              Instant 12-chapter Bible story + Memory Verse + Prayer with zero image wait. Preserves tokens and exports a clean bedtime reader PDF.
            </p>
            <div className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg inline-block">
              Best for: Fast Nightly Devotions
            </div>
          </div>
        </div>
      </div>

      {/* White-Label Physical Print Comparison Table */}
      <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
              Doorstep Print Fulfillment
            </span>
            <h3 className="text-2xl font-black font-fredoka text-stone-900 mt-2">
              Printed Physical Bible Storybooks: Specs & Pricing
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-stone-600">
            <Truck className="w-4 h-4 text-amber-600" /> Shipped Direct to Families Worldwide
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-stone-500 text-xs uppercase font-extrabold">
                <th className="py-3 px-4">Format</th>
                <th className="py-3 px-4">Size & Specs</th>
                <th className="py-3 px-4">Production & Binding</th>
                <th className="py-3 px-4">Retail Price</th>
                <th className="py-3 px-4">Family Keepsake Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium">
              <tr>
                <td className="py-4 px-4 font-bold text-stone-900">Deluxe Color Paperback</td>
                <td className="py-4 px-4 text-stone-600">8.5" × 8.5" Square • 32 Pages • Gloss Cover</td>
                <td className="py-4 px-4 text-stone-600">Premium Color Print</td>
                <td className="py-4 px-4 font-black text-amber-600 text-base">$19.99</td>
                <td className="py-4 px-4 text-emerald-600 font-bold">✨ Lightweight & Bedtime Ready</td>
              </tr>
              <tr>
                <td className="py-4 px-4 font-bold text-stone-900">Heirloom Casewrap Hardcover</td>
                <td className="py-4 px-4 text-stone-600">8.5" × 8.5" Square • 32 Pages • Case Laminate</td>
                <td className="py-4 px-4 text-stone-600">Hardcover Case Binding</td>
                <td className="py-4 px-4 font-black text-amber-600 text-base">$29.99</td>
                <td className="py-4 px-4 text-amber-600 font-bold">👑 Forever Faith Heirloom Gift</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
