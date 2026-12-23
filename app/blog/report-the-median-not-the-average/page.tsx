import type { Metadata } from 'next';
import BlogPostLayout from '@/components/blog/BlogPostLayout';
import MidArticleCTA from '@/components/blog/MidArticleCTA';
import PullQuote from '@/components/blog/PullQuote';
import { pageMetadata } from '@/lib/seo';
import { getPostBySlug } from '../posts';

const post = getPostBySlug('report-the-median-not-the-average')!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.excerpt,
  path: `/blog/${post.slug}`,
  keywords: ["median cost per lead","franchise marketing reporting","franchisee benchmarks","multi-location paid ads","cost per lead benchmarks"],
});

export default function Post() {
  return (
    <BlogPostLayout post={post}>
      <p className="mb-6">
        I pulled this report on December 23 with half my team already gone for the holidays. Last 30 days across the locations we run paid lead generation for: 18,259 leads on $329,849.89 of ad spend. Blended cost per lead, $18.07.
      </p>
      <p className="mb-6">
        That blended number looks great on a slide. It is also the number I trust the least, and it is the one I will not send to an owner.
      </p>
      <p className="mb-6">
        Here is what I send instead, why, and how you can rebuild your own franchisee report on Monday without buying anything.
      </p>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        An average lets your best location pay for your worst ones
      </h2>
      <p className="mb-6">
        Blended cost per lead is total spend divided by total leads. One high-volume, low-cost location can carry a whole brand's number down, and the owner three states away who is paying double never shows up in it.
      </p>
      <p className="mb-6">
        Across Pilates Addiction we had 66 live locations with at least 3 leads this month. The median cost per lead was $17.64. A quarter of those locations came in under $14.22. A quarter came in over $21.64. The best single location was $7.58.
      </p>
      <p className="mb-6">
        The median is the honest one. It says a typical owner in this brand paid about $17.64 for a lead last month. An owner can hold their own dashboard next to it and know in a few seconds whether they are ahead or behind. That is the whole point of a benchmark.
      </p>
      <p className="mb-6">
        One more thing about that count. I only include locations with at least 3 leads in the month. A studio that turned ads on last Tuesday is not a data point, it is noise, and including it makes your brand look worse than it is.
      </p>
      <PullQuote>An average lets your best location pay for your worst ones.</PullQuote>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        The quartiles tell you where to spend your coaching hours
      </h2>
      <p className="mb-6">
        The median alone is still not enough. You need the spread around it, because the spread is where the money is hiding.
      </p>
      <p className="mb-6">
        IMAGE Studios last 30 days: 22 live locations, 771 leads, $31,171.87 spend, median cost per lead $41.31. A quarter of those locations were under $33.73. A quarter were over $53.97. The best single location was $9.57.
      </p>
      <p className="mb-6">
        Look at that $9.57 next to that $53.97. Same brand, same creative library, same offer structure. The gap is not the ad platform. It is market density, local offer, follow-up speed and how fast the owner feeds us content.
      </p>
      <p className="mb-6">
        So do not set your brand target at the median. Set it at the number a quarter of your locations are already beating. For IMAGE that is $33.73. For Pilates Addiction that is $14.22. A target that someone in your network already hit every day last month is a target nobody can argue with.
      </p>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        The medians moved the wrong way this month, and I am going to say so
      </h2>
      <p className="mb-6">
        We think no news is bad news, so here is the news. Pilates Addiction's median cost per lead went from $16.34 the prior 30 days to $17.64. Ultimate Longevity Center went from $13.75 to $16.60. iFlex went from $15.85 to $22.08.
      </p>
      <p className="mb-6">
        Two went the other way. IMAGE Studios improved from $45.10 to $41.31. BODY20 improved from $43.54 to $26.33.
      </p>
      <p className="mb-6">
        Now the number I actually act on, which is how many individual locations improved versus the prior period. Pilates Addiction, 26 of 66. IMAGE, 11 of 22. BODY20, 5 of 9. Ultimate Longevity Center, 4 of 21. iFlex, 1 of 11.
      </p>
      <p className="mb-6">
        That iFlex line is the one that got my attention Monday morning. When 1 of 11 locations improves, that is not eleven owners who each got worse at marketing in the same month. That is a shared asset problem: creative fatigue, an offer that stopped converting, or December auction pressure. We are treating it as a creative refresh job at the brand level, not as franchisee coaching.
      </p>
      <p className="mb-6">
        That is the rule I would hand any franchisor. When most of a brand's locations move in the same direction in the same month, fix the thing they all share. When they scatter, go location by location.
      </p>
      <MidArticleCTA />

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        What to put in your monthly franchisee report
      </h2>
      <p className="mb-6">
        Per brand, and per region if you are big enough to have regions, send these lines every month:
      </p>
      <p className="mb-6">
        Median cost per lead. The number a quarter of locations beat, and the number a quarter of locations missed. The best single location in the brand. The count of locations that improved versus the prior period. And your definition of a live location, stated plainly, so nobody thinks you are hiding the ones that are struggling.
      </p>
      <p className="mb-6">
        Then send it to every franchisee, not just the ones who email you. The owners who are quiet are not happy, they are busy, and they are comparing notes with each other anyway. We know all the owners talk. You are better off being the source.
      </p>
      <p className="mb-6">
        The version we use is the exact same dashboard our team uses. No cleaned-up export, no slide treatment. When an owner is above the median, I would rather they see it from us at nine in the morning than hear it in a Facebook group at nine at night.
      </p>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        Ask the owners how it feels, separately from how it performs
      </h2>
      <p className="mb-6">
        Cost per lead and owner satisfaction are two different numbers, and one does not predict the other. We run Pulse surveys to get the second one.
      </p>
      <p className="mb-6">
        Last 90 days: 49 responses, average 4.04 out of 5, with 21 perfect scores.
      </p>
      <p className="mb-6">
        I read the 21 perfect scores once. I read the rest twice. A location can be sitting under its brand median and still have an owner who feels ignored, because nobody explained what changed or why spend moved. That is a communication failure, not a performance failure, and it is cheaper to fix.
      </p>
      <p className="mb-6">
        If you do not have a quiet, repeatable way for franchisees to score their marketing support, you are grading your own homework.
      </p>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        What this means for your network
      </h2>
      <p className="mb-6">
        If you have enough locations to fill a conference room, the median and the spread are your management tools. The median tells you what normal looks like. The quartile boundaries tell you how wide the gap is between your best operators and the rest. The count of locations improving tells you whether to fix a shared asset or coach an individual.
      </p>
      <p className="mb-6">
        If you are big enough that you cannot call every owner, those four lines become your early warning system. You will catch a brand-wide creative problem in a month instead of a quarter, because the direction of travel shows up before the blended number does.
      </p>
      <p className="mb-6">
        None of this requires new software. It requires that you stop reporting one number for everybody and start reporting the shape of your network.
      </p>
      <p className="mb-6">
        Your best location already proved what is possible. Your job is to show everyone else where they sit next to it.
      </p>
    </BlogPostLayout>
  );
}
