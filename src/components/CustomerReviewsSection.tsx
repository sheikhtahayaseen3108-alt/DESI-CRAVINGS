import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquarePlus, Star } from 'lucide-react';
import type { CustomerReview } from '../types/menu';

const REVIEWS_STORAGE_KEY = 'desi_cravings_customer_reviews_v1';

const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    customerName: 'Hamza Tariq',
    area: 'Karim Park, Lahore',
    dishOrdered: 'Malai Boti & Chicken Kabab',
    categoryTag: 'BBQ & Kababs',
    rating: 5,
    dateLabel: '2 days ago',
    comment:
      'Ordered fresh seekh kababs and Malai Boti for dinner. The charcoal aroma was spot on, meat was super tender, and the mint raita plus BBQ sauce made it complete.',
  },
  {
    id: 'rev-2',
    customerName: 'Ayesha Siddiqui',
    area: 'Islampura, Lahore',
    dishOrdered: 'Cheese Paratha Roll & Chicken Cheese Shawarma',
    categoryTag: 'Rolls & Shawarma',
    rating: 5,
    dateLabel: '5 days ago',
    comment:
      'Cheese Paratha Roll at Rs. 300 is unbeatable value. Crispy flaky paratha outside, generous melted cheese inside, and arrived piping hot via home delivery.',
  },
  {
    id: 'rev-3',
    customerName: 'Bilal Mahmood',
    area: 'Ravi Road, Lahore',
    dishOrdered: 'Friends Deal 2 (Rs. 999)',
    categoryTag: 'Deals',
    rating: 5,
    dateLabel: '1 week ago',
    comment:
      'Three of us shared Friends Deal 2 and honestly could not finish everything. Getting chicken kabab, beef kabab, malai boti, nablet, 2 naans, and a 0.5L drink for 999 is great.',
  },
  {
    id: 'rev-4',
    customerName: 'Zainab Kashif',
    area: 'Gulshan-e-Ravi, Lahore',
    dishOrdered: 'Tikka Burger & Malai Burger',
    categoryTag: 'Burgers',
    rating: 4,
    dateLabel: '1 week ago',
    comment:
      'Loved the smoky spice on the Tikka Burger fillet and the creamy herb sauce on the Malai Burger. Buns were nicely toasted and did not get soggy on delivery.',
  },
  {
    id: 'rev-5',
    customerName: 'Usman Farooq',
    area: 'Sanda, Lahore',
    dishOrdered: 'Dhamaaka Roll & Shapaata Roll',
    categoryTag: 'Rolls & Shawarma',
    rating: 5,
    dateLabel: '2 weeks ago',
    comment:
      'Dhamaaka Roll actually lives up to the name — heavy portion, proper chili heat, and stuffed all the way through. One roll is easily a full meal.',
  },
  {
    id: 'rev-6',
    customerName: 'Saad Rehman',
    area: 'Data Darbar Area, Lahore',
    dishOrdered: 'Satrangi Platter (Rs. 3,999)',
    categoryTag: 'Deals',
    rating: 5,
    dateLabel: '3 weeks ago',
    comment:
      'Booked the Satrangi Platter on WhatsApp for a family get-together. Every single item from Chicken Chaanp to Cheese Kabab and 0.5kg Malai Boti was freshly grilled.',
  },
];

type ReviewFilter = 'All' | 'BBQ & Kababs' | 'Rolls & Shawarma' | 'Burgers' | 'Deals';

const REVIEW_FILTERS: ReviewFilter[] = [
  'All',
  'BBQ & Kababs',
  'Rolls & Shawarma',
  'Burgers',
  'Deals',
];

function loadSavedUserReviews(): CustomerReview[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const StarRow: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => {
      const filled = i < rating;
      return (
        <Star
          key={i}
          className={`h-4 w-4 ${
            filled ? 'fill-gold-400 text-gold-400' : 'text-charcoal-700'
          }`}
          aria-hidden="true"
        />
      );
    })}
  </div>
);

export const CustomerReviewsSection: React.FC = () => {
  const [userReviews, setUserReviews] = useState<CustomerReview[]>(loadSavedUserReviews);
  const [filter, setFilter] = useState<ReviewFilter>('All');
  const [showForm, setShowForm] = useState(false);

  // Add Review Form State
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerArea, setReviewerArea] = useState('');
  const [dishOrdered, setDishOrdered] = useState('');
  const [categoryTag, setCategoryTag] =
    useState<CustomerReview['categoryTag']>('BBQ & Kababs');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(userReviews));
    } catch {
      // Ignore storage errors
    }
  }, [userReviews]);

  const allReviews = useMemo(
    () => [...userReviews, ...INITIAL_REVIEWS],
    [userReviews]
  );

  const visibleReviews = useMemo(() => {
    if (filter === 'All') return allReviews;
    return allReviews.filter((r) => r.categoryTag === filter);
  }, [allReviews, filter]);

  const averageRating = useMemo(() => {
    if (allReviews.length === 0) return '5.0';
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / allReviews.length).toFixed(1);
  }, [allReviews]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewerName.trim().length < 2 || comment.trim().length < 8) return;

    const created: CustomerReview = {
      id: `user-rev-${Date.now()}`,
      customerName: reviewerName.trim(),
      area: reviewerArea.trim() || 'Lahore',
      dishOrdered: dishOrdered.trim() || 'DESI CRAVINGS Specialty',
      categoryTag,
      rating,
      dateLabel: 'Just now',
      comment: comment.trim(),
    };

    setUserReviews((prev) => [created, ...prev]);
    setReviewerName('');
    setReviewerArea('');
    setDishOrdered('');
    setRating(5);
    setComment('');
    setFilter('All');
    setShowForm(false);
  };

  return (
    <section
      id="reviews"
      aria-label="Customer Reviews"
      className="border-t border-white/10 bg-charcoal-950 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Rating Summary */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Verified Diner Feedback
            </p>
            <h2 className="font-display mt-1 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              CUSTOMER REVIEWS
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-stone-300">
              <StarRow rating={5} />
              <span className="tabular-nums font-bold text-white">{averageRating} / 5.0</span>
              <span aria-hidden="true" className="text-stone-500">
                ·
              </span>
              <span className="tabular-nums text-stone-400">
                Based on {allReviews.length} customer reviews
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-xl border border-gold-400/40 bg-gold-400/10 px-4 py-2.5 text-xs font-bold text-gold-400 transition-colors hover:bg-gold-400 hover:text-charcoal-950 lg:self-auto cursor-pointer"
          >
            <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{showForm ? 'Close Review Form' : 'Write a Review'}</span>
          </button>
        </div>

        {/* Interactive Leave a Review Form */}
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmitReview}
            className="mt-6 rounded-2xl border border-gold-400/30 bg-charcoal-900 p-6"
          >
            <h3 className="font-display text-2xl font-bold text-white">Share Your Experience</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="rev-name" className="mb-1 block text-xs font-medium text-stone-300">
                  Your Name *
                </label>
                <input
                  id="rev-name"
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="e.g. Omar Hayat"
                  className="h-10 w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="rev-area" className="mb-1 block text-xs font-medium text-stone-300">
                  Area / Neighborhood
                </label>
                <input
                  id="rev-area"
                  type="text"
                  value={reviewerArea}
                  onChange={(e) => setReviewerArea(e.target.value)}
                  placeholder="e.g. Karim Park, Lahore"
                  className="h-10 w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="rev-dish" className="mb-1 block text-xs font-medium text-stone-300">
                  Dish or Deal Ordered
                </label>
                <input
                  id="rev-dish"
                  type="text"
                  value={dishOrdered}
                  onChange={(e) => setDishOrdered(e.target.value)}
                  placeholder="e.g. Chicken Kabab & Tikka Boti"
                  className="h-10 w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="rev-category"
                  className="mb-1 block text-xs font-medium text-stone-300"
                >
                  Category
                </label>
                <select
                  id="rev-category"
                  value={categoryTag}
                  onChange={(e) =>
                    setCategoryTag(e.target.value as CustomerReview['categoryTag'])
                  }
                  className="h-10 w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 text-sm text-white focus:border-gold-400 focus:outline-none"
                >
                  <option value="BBQ & Kababs">BBQ &amp; Kababs</option>
                  <option value="Rolls & Shawarma">Rolls &amp; Shawarma</option>
                  <option value="Burgers">Burgers</option>
                  <option value="Deals">Deals</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium text-stone-300">Your Rating:</span>
              <div className="flex items-center gap-1" role="group" aria-label="Select star rating">
                {[1, 2, 3, 4, 5].map((starVal) => (
                  <button
                    key={starVal}
                    type="button"
                    onClick={() => setRating(starVal)}
                    aria-label={`${starVal} star${starVal > 1 ? 's' : ''}`}
                    className="p-1 transition-transform hover:scale-110 cursor-pointer"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        starVal <= rating ? 'fill-gold-400 text-gold-400' : 'text-stone-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="rev-comment"
                className="mb-1 block text-xs font-medium text-stone-300"
              >
                Your Review *
              </label>
              <textarea
                id="rev-comment"
                rows={3}
                required
                minLength={8}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell others how the food tasted..."
                className="w-full rounded-lg border border-white/15 bg-charcoal-950 px-3 py-2 text-sm text-white placeholder:text-stone-500 focus:border-gold-400 focus:outline-none"
              />
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center rounded-xl bg-gold-400 px-5 py-2 text-xs font-bold text-charcoal-950 hover:bg-gold-500 cursor-pointer"
              >
                Post Review
              </button>
            </div>
          </motion.form>
        )}

        {/* Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter customer reviews"
        >
          {REVIEW_FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`min-h-[38px] rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-gold-400 text-charcoal-950'
                    : 'border border-white/10 bg-charcoal-900 text-stone-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* Reviews Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-charcoal-900 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <StarRow rating={review.rating} />
                  <span className="text-xs text-stone-400">{review.dateLabel}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-stone-200">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-sm font-bold text-white">{review.customerName}</p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-stone-400">
                  <span>{review.area}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-gold-400/90">{review.dishOrdered}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
