import type { Metadata } from 'next';
import BlogPostLayout from '@/components/blog/BlogPostLayout';
import MidArticleCTA from '@/components/blog/MidArticleCTA';
import PullQuote from '@/components/blog/PullQuote';
import { pageMetadata } from '@/lib/seo';
import { getPostBySlug } from '../posts';

const post = getPostBySlug('blended-cpl-hides-the-spread')!;

export const metadata: Metadata = pageMetadata({
  title: post.title,
  description: post.excerpt,
  path: `/blog/${post.slug}`,
  keywords: ["franchise marketing analytics","cost per lead","median cost per lead","franchise reporting","multi-unit marketing"],
});

export default function Post() {
  return (
    <BlogPostLayout post={post}>
      <p className="mb-6">
        I read the same dashboard every morning, usually before anyone else on my team is awake. As of December 2, 2026, the last 30 days of paid lead generation across every brand we run came back at 20,495 leads on $343,011.53 of ad spend. Blended cost per lead: $16.74.
      </p>
      <p className="mb-6">
        That is a clean number for a board slide. It is close to useless for running a network.
      </p>
      <p className="mb-6">
        Here is why, and here is the report I would build instead if I were sitting in your seat.
      </p>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        An average of averages hides the brand you should be worried about
      </h2>
      <p className="mb-6">
        The blended $16.74 is not what a single owner anywhere actually pays. Pull the brands apart and the range opens up fast. Ultimate Longevity Center sits at a median cost per lead of $13.12. IMAGE Studios sits at $43.40. Same ad platforms, same media buyers, same week. Completely different businesses. A salon suite lease and a Pilates intro offer were never going to cost the same to source.
      </p>
      <p className="mb-6">
        There is a second problem with blending. Volume wins. Pilates Addiction produced 11,991 of those 20,495 leads, so the network number is mostly Pilates Addiction's number wearing a network costume. If IMAGE got worse by a lot and Pilates got better by a little, the blended line still goes down and nobody asks a question.
      </p>
      <p className="mb-6">
        The rule I would write on the wall: never report a cost per lead that spans two brands. Ever. One table per brand, stacked on one page, is fine. One number for all of them is a decision you cannot act on.
      </p>
      <PullQuote>A blended cost per lead tells you the network is alive. The median and the spread tell you where to spend your Monday.</PullQuote>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        Report the median, then the quartiles, then the best unit
      </h2>
      <p className="mb-6">
        Take Pilates Addiction. Sixty-four live locations with 3 or more leads this month, median cost per lead $16.72. A quarter of those locations are under $14.51. A quarter are over $21.08. The best single location is at $6.26.
      </p>
      <p className="mb-6">
        The median tells you the middle is healthy. The distance between $14.51 and $21.08 is the actual management job. That gap is where your field team should spend the week, not on the median.
      </p>
      <p className="mb-6">
        The best unit matters for a different reason. $6.26 proves the offer and the creative can work at that price in a real market with a real owner. It sets the floor you are chasing, and it gives you a studio to go film.
      </p>
      <p className="mb-6">
        The shape of the spread tells you what kind of problem you have. iFlex is tight: median $18.28, a quarter under $16.84, a quarter over $20.84. Tight means the playbook travels and the variance is mostly market. BODY20 is wide: median $19.34, a quarter under $13.31, a quarter over $35.49. Wide means execution is doing more work than geography, and that is the kind of problem field support can actually fix.
      </p>
      <MidArticleCTA />

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        Count the locations that improved, not the direction of the average
      </h2>
      <p className="mb-6">
        Month over month, I care about two things: did the median move, and how many individual locations moved with it. One without the other lies to you.
      </p>
      <p className="mb-6">
        Pilates Addiction's median went from $17.88 to $16.72, and 29 of 64 locations improved versus the prior 30 days. iFlex went from $22.94 to $18.28 with 8 of 12 improved. That second one is a real trend. Most of the units moved the same direction as the average, which means whatever we changed is in the system, not in one lucky market.
      </p>
      <p className="mb-6">
        BODY20's median went from $32.36 to $19.34, which looks like the headline of the month. Then you see it is 7 locations with 4 of 7 improved. I will take it, and I will not build a strategy deck on it until there are more units in the sample.
      </p>
      <p className="mb-6">
        Ultimate Longevity Center is the interesting one. The median moved the wrong way, $12.21 to $13.12, while 10 of 21 locations improved. That is not one story, it is two: a group getting better and a group getting worse at the same time. If you only read the median, you go looking for a network-wide cause that does not exist.
      </p>
      <p className="mb-6">
        IMAGE Studios is where I would spend Monday. Median $40.59 to $43.40 with 8 of 26 improved. Both numbers point the same direction, so that is a list of specific owners to call, not a theory.
      </p>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        Decide who is in the report before you look at the report
      </h2>
      <p className="mb-6">
        Every number above uses the same inclusion rule: live locations with 3 or more leads in the window. We set that rule in advance and we do not move it.
      </p>
      <p className="mb-6">
        This sounds like bookkeeping. It is not. On a brand with a handful of live units, one location that launched late in the window with a single expensive lead can swing the median enough to change what the whole leadership team talks about that week. Same with a studio that paused spend for a remodel.
      </p>
      <p className="mb-6">
        Pick your window too, 30-day rolling or calendar month, and never switch it mid-argument. The fastest way to lose a franchisee's trust is to show them a number that changed definitions between two meetings.
      </p>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        Put the satisfaction number on the same page as the cost number
      </h2>
      <p className="mb-6">
        We run a Pulse survey with owners. Last 90 days: 72 responses, average 4.08 out of 5, 32 perfect scores.
      </p>
      <p className="mb-6">
        I show that next to the cost per lead tables on purpose, and I read it the same way. Thirty-two perfect scores out of 72 responses with an average of 4.08 means a real group sits below the average. The satisfaction number has a spread just like the cost number does, and the average hides it just as well.
      </p>
      <p className="mb-6">
        In my experience those two spreads overlap. The owners paying the top-quartile price are usually the ones giving the middling scores, and they are usually the ones who have not heard from anyone in three weeks. No news is bad news.
      </p>

      <h2
        className="font-extrabold mt-14 mb-5 text-tx"
        style={{ fontSize: 'clamp(26px,3vw,34px)', letterSpacing: '-.025em', lineHeight: 1.2 }}
      >
        What this means for your network
      </h2>
      <p className="mb-6">
        Five changes you can make to your marketing report before your Monday call. Split every table by brand. Replace the average with the median plus the top and bottom quartile. Add a count of how many locations improved versus the prior period. Write the inclusion rule at the top of the page. Then call the bottom quartile by name.
      </p>
      <p className="mb-6">
        None of that requires new software. It requires deciding that the summary number is for the board and the spread is for the business.
      </p>
      <p className="mb-6">
        Whether your network has a few dozen locations or several hundred, the blended number will keep looking calm while a quarter of your owners pay the top-quartile price and wonder why their studio feels harder than the one two states over. The median tells you where the middle really is. The quartiles tell you where the work is. The count of improved locations tells you whether anything you did last month actually landed.
      </p>
      <p className="mb-6">
        Those owners are comparing notes with each other either way. You may as well have the same numbers they do.
      </p>
    </BlogPostLayout>
  );
}
