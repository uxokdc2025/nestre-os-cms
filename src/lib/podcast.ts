// Better Mind, from the reviewed hub copy and the show's RSS notes (show 2514540).
// The two Existing pages use the RSS title for that episode. Chapter lists come
// from the feed's chapter timestamps.
import type { MetadataRoute } from 'next'
import {
  ORG_ID,
  PODCAST_APPLE,
  PODCAST_FEED,
  PODCAST_SPOTIFY,
  PODCAST_YOUTUBE,
  SITE_URL,
  abs,
  podcastSeriesId,
} from '@/lib/seo'

export { PODCAST_APPLE, PODCAST_FEED, PODCAST_SPOTIFY, PODCAST_YOUTUBE }

export const HUB_PATH = '/podcast'
export const HUB_TITLE = 'Better Mind Podcast | Mindset Conversations by NESTRE'
export const HUB_DESCRIPTION =
  "Better Mind is NESTRE's podcast with Dr. Tommy Shavers and Chloe DeLuca: real talk on failure, imposter syndrome, self-awareness and the minds of great performers."

export const HUB_INTRO =
  "Better Mind is NESTRE's podcast about making better sense of everyday life. NESTRE founder Dr. Tommy Shavers and co-host Chloe DeLuca, a former pro track and field athlete, talk through failure, imposter syndrome, self-awareness and what it means to be human. In the G.O.A.T. Series they go inside the minds of world-class performers. Come curious, leave reframed."

export const HOSTS = 'Dr. Tommy Shavers and Chloe DeLuca'
export const COVER = '/podcast/cover.jpg'
export const COVER_ALT = 'The Better Mind podcast cover, with Dr. Tommy Shavers and Chloe DeLuca.'

// Hub hero: Chloe's podcast montage (Dec 8 drop), H.264 MP4 with no audio track
// plus a poster cut from its first frame, the same way the ad persona films ship.
export const HERO_VIDEO = '/podcast/hero/better-mind-montage.mp4'
export const HERO_POSTER = '/podcast/hero/better-mind-montage.jpg'

/** Every episode, grouped by season ("View All Episodes" on the hub). */
export const EPISODES_PATH = '/podcast/episodes'

const HOST_ACTORS = [
  { '@type': 'Person' as const, name: 'Dr. Tommy Shavers' },
  { '@type': 'Person' as const, name: 'Chloe DeLuca' },
]

export type NoteBlock = { p: string } | { ul: string[] }

export type Chapter = { time: string; seconds: number; title: string }

export type PodcastEpisode = {
  slug: string
  title: string
  date: string
  season: 1 | 2
  episode: number
  durationSec: number
  about: string
  guest: string | null
  /** Null when the episode has no public YouTube video. */
  youtubeId: string | null
  enclosure: string
  notes: NoteBlock[]
  chapters?: Chapter[]
}

export const EPISODES: PodcastEpisode[] = [
  {
    slug: 'into-the-mind-of-thee-blackbadger',
    title: 'Into the Mind of Thee BlackBadger, with Christian Haynes',
    date: '2026-10-12',
    season: 2,
    episode: 5,
    durationSec: 3840,
    about: 'Walking on, taking a leap of faith, and the strengths that come naturally.',
    guest: 'Christian Haynes',
    youtubeId: '9blnYRf2efM',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/19932674-into-the-mind-of-thee-blackbadger.mp3',
    notes: [
      {
        p: 'From walking on to a Division I football team to building an audience of over 7 million, Christian Haynes, aka Thee Black Badger, shares how faith, consistency, and authenticity have shaped his journey.',
      },
      {
        p: 'In this episode of The Better Mind Podcast: The GOAT Series, we explore the mind behind his creativity, uncover his unique cognitive strengths through his NESTRE Mindset Profile, and discuss the challenges of stepping into something bigger.',
      },
    ],
  },
  {
    slug: 'into-the-mind-of-masai-russell-with-nestre',
    title: 'Into the Mind of Masai Russell',
    date: '2026-05-18',
    season: 2,
    episode: 4,
    durationSec: 3891,
    about: 'Going from underdog to "the one being chased".',
    guest: 'Masai Russell',
    youtubeId: 'GAHzkONp0u0',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/19163814-into-the-mind-of-masai-russell-with-nestre.mp3',
    notes: [
      {
        p: 'Choosing Nike. Staying at Kentucky. Cocky vs. confidence. Why the work is the gift. And what Masai Russell’s NESTRE Mind & Brain data reveals about the mindset behind one of the fastest hurdlers in the world.',
      },
      {
        p: 'We talk about it all — but more importantly, we explore the mind behind the success of Masai Russell.',
      },
      {
        p: 'Step inside the mind of greatness. This isn’t just about medals or records — it’s about mindset.',
      },
      {
        p: 'The G.O.A.T. Series gives viewers the opportunity to “look under the hood” of world-class performers and walk away with real insights they can apply to their own lives.',
      },
      {
        p: 'Take a listen to this raw, empowering conversation amongst friends and discover your own mindset profile. Do you have a mind & brain like Masai Russell?',
      },
    ],
  },
  {
    slug: 'inside-the-mind-of-a-leader-joe-byerly',
    title: 'Inside the Mind of a Leader: Joe Byerly',
    date: '2026-05-04',
    season: 2,
    episode: 3,
    durationSec: 4202,
    about:
      "Leading under pressure and reviewing your decisions; a retired U.S. Army Lieutenant Colonel's view.",
    guest: 'Joe Byerly',
    youtubeId: 'OWOBvu-GVrA',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/19091472-inside-the-mind-of-a-leader-joe-byerly.mp3',
    notes: [
      { p: 'What separates good from G.O.A.T.? Mindset' },
      {
        p: 'In this episode of The G.O.A.T. Series, powered by NESTRE™, we sit down with Joe Byerly—retired U.S. Army Lieutenant Colonel Joe brings a rare perspective on what it actually takes to lead, make choices and keep a level head under high stress.',
      },
      {
        p: 'We discuss Joe’s Mental and Cognitive data that was captured in the NESTRE Neuro labs, and break down the cognitive ceilings and floors of his mind.',
      },
      {
        p: 'Founder of From The Green Notebook, Joe is helping people rethink leadership through journaling, reflection, and learning how to apply the “cognitive currency.” concept to his routine to better optimize his life.',
      },
      { p: 'We discuss' },
      {
        ul: [
          'Cognitive currency',
          'Journaling as data tracking',
          'Becoming an observer of your own patterns',
          'How self-reflection translates to better leadership',
          'Making choices',
        ],
      },
      { p: 'If you have a brain, this episode is for you. Let’s Go.' },
    ],
  },
  {
    slug: 'megatron-mindset',
    title: 'MEGATRON Mindset, with Calvin Johnson',
    date: '2026-04-20',
    season: 2,
    episode: 2,
    durationSec: 2133,
    about: 'The mindset of an elite performer on and off the field.',
    guest: 'Calvin Johnson',
    youtubeId: 'tNQwCSv0pSc',
    enclosure: 'https://www.buzzsprout.com/2514540/episodes/19032585-megatron-mindset.mp3',
    notes: [
      {
        p: 'Step inside the mind of greatness. This isn’t just about medals or records—it’s about mindset.',
      },
      {
        p: 'In the second episode of The G.O.A.T. Series, we go inside the life and mindset of Calvin Johnson—husband, father, CEO, Detroit Lions legend, Hall of Famer, and one of the most dominant wide receivers of all time… Megatron.',
      },
      {
        p: 'Chloe DeLuca & Dr. Tommy Shavers the founder and CEO of NESTRE, Calvin sits down with The Better Mind Podcast providing a thoughtful conversation and an insightful look inside of Calvin’s mind and brain.',
      },
      {
        p: 'Take a listen to this raw, honest and empowering conversation amongst friends, and find out for yourself what your NESTRE mindset profile score is. Do you have a mind & brain like Megatron.. A.K.A. Calvin Johnson?',
      },
      {
        p: 'Want to get wired up like Calvin Johnson to find out your G.O.A.T.? Email us here & tell us the podcast sent you — neurolabs@nestreperformance.com',
      },
      {
        p: 'The G.O.A.T. Series provides our viewers a chance to “look under the hood” of a world-class performer and walk away with insights you can actually apply to your own life. Lets Go!',
      },
    ],
  },
  {
    slug: 'the-mind-of-sydney-mclaughlin-levrone-with-nestre',
    title: 'The Mind of Sydney McLaughlin-Levrone',
    date: '2026-04-06',
    season: 2,
    episode: 1,
    durationSec: 2923,
    about: 'Structure, new challenges, and what a Mindset Profile is.',
    guest: 'Sydney McLaughlin-Levrone',
    youtubeId: 'D8w4fpgVJUQ',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/18959493-the-mind-of-sydney-mclaughlin-levrone-with-nestre.mp3',
    notes: [
      {
        p: 'Step inside the mind of greatness—this isn’t just about medals or records, it’s about mindset.',
      },
      {
        p: 'To kick off The G.O.A.T. Series, we sit down with soon-to-be mom Sydney McLaughlin-Levrone—a 4× Olympic gold medalist, 400m hurdles world record holder, and 400m American record holder.',
      },
      {
        p: 'Co-hosted by former teammate Chloe DeLuca and Dr. Tommy Shavers, founder & CEO of NESTRE Health & Performance, this Better Mind Podcast episode offers a thoughtful, insightful look inside Sydney’s mind and brain.',
      },
      {
        p: 'From her new journey into motherhood to her love for event planning, Sydney shares how her mind thrives on structure and order, and what it’s like to take the NESTRE Mindset Profile Assessment—giving her language to recognize and understand the patterns she experiences daily.',
      },
      {
        p: 'Tune into this raw, honest, and empowering conversation among friends—and discover your own NESTRE mindset profile score. Do you have a mind like Sydney McLaughlin-Levrone?',
      },
      {
        p: 'The G.O.A.T. Series provides our viewers a chance to “look under the hood” of world-class performers and walk away with insights you can actually apply to your own life. Lets Go!',
      },
    ],
    chapters: [
      { time: '0:00', seconds: 0, title: 'The Mind Of Sydney McLaughlin-Levrone with NESTRE' },
      { time: '4:12', seconds: 252, title: "Chloe's shares friendship stories with Sydney" },
      { time: '25:18', seconds: 1518, title: "Sydney's NESTRE Mindset Profile Overview" },
    ],
  },
  {
    slug: 'epilogue-life-is-a-continuum',
    title: 'Epilogue: Life Is a Continuum (Being Human, Part 4)',
    date: '2026-03-23',
    season: 1,
    episode: 12,
    durationSec: 2606,
    about: 'Living with intention because today shapes what comes next.',
    guest: null,
    youtubeId: 'lHIBjdFGOgw',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/18843774-epilogue-life-is-a-continuum.mp3',
    notes: [
      {
        p: 'In this final chapter of our journey, we arrive at the epilogue — the place where Being meets reality. We began with Existing, moved through Essence, and expanded into Extension, exploring who we are at our core and who we become through connection with others. Now, we bring the series full circle by focusing on the people who shape us, the purpose that anchors us, and the pursuits that align with who we truly are. We confront the reality of progression — the truth that every life has an arc, a shelf life, and a moment that asks us to choose who we will be. Let’s dive into the final episode of this four-part series on The Better Mind Podcast.',
      },
    ],
  },
  {
    slug: 'extension-the-science-of-being-human',
    title: 'Extension: The Science of Being Human (Part 3)',
    date: '2026-03-11',
    season: 1,
    episode: 11,
    durationSec: 2519,
    about: "Why people need community, with the hosts' spouses.",
    guest: null,
    youtubeId: 'v0IcLkNIzFM',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/18796795-extension-the-science-of-being-human.mp3',
    notes: [
      {
        p: 'Welcome back to The Better Mind Podcast, powered by NESTRE, with Dr. Tommy Shavers and Chloe DeLuca. This episode marks the third chapter in our four-part series exploring the reality of being human. In Episode 1, we laid the foundation by unpacking what it truly means to exist, and in Episode 2, we explored human essence and the importance of honoring others wherever they are on their journey of self-discovery. Today, we move into the science of togetherness — why social connection isn’t optional, but essential for human thriving. To bring this conversation to life, we’re joined by the people in our own lives who help us thrive in every aspect of being human. As always, come curious, leave reframed, and let’s dive in.',
      },
    ],
  },
  {
    slug: 'existing-the-concept-of-being-pt-1',
    title: 'Existing: The Concept of Being Pt.1',
    date: '2025-12-22',
    season: 1,
    episode: 10,
    durationSec: 2922,
    about: 'Identity and "why am I the way I am".',
    guest: null,
    youtubeId: 'MVrJYoP1Nyk',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/18397448-existing-the-concept-of-being-pt-1.mp3',
    notes: [
      { p: 'We were meant to do MORE than just… be. We were made to live!' },
      {
        p: 'In this first episode of our 4 part series, we explore what it means to simply exist. We break down the idea of Being — from the inner, biological level to the bigger, philosophical one.',
      },
      { p: 'We talk about:' },
      {
        ul: [
          'How the body and brain work to stay balanced (homeostasis)',
          'Why that balance matters for our mental, emotional, and physical stability',
          'The difference between being and doing — and why so many of us feel pressured to always be “on”',
          'Simple tools you can use right now to ground yourself in the present moment',
        ],
      },
      {
        p: 'This episode sets the foundation for the rest of the series. Come curious and leave reframed!',
      },
    ],
  },
  {
    slug: 'existing-the-concept-of-being',
    title: 'Existing: The Concept of Being',
    date: '2025-12-08',
    season: 1,
    episode: 9,
    durationSec: 1806,
    about: 'What it means to exist, and to be present on purpose.',
    guest: null,
    youtubeId: 'TAJHgg5ZkHQ',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/18314539-existing-the-concept-of-being.mp3',
    notes: [
      { p: 'We were meant to do MORE than just… be. We were made to live!' },
      {
        p: 'In this first episode of our 4 part series, we explore what it means to simply exist. We break down the idea of Being — from the inner, biological level to the bigger, philosophical one.',
      },
      { p: 'We talk about:' },
      {
        ul: [
          'How the body and brain work to stay balanced (homeostasis)',
          'Why that balance matters for our mental, emotional, and physical stability',
          'The difference between being and doing',
          'Simple tools you can use right now to ground yourself in the present moment',
        ],
      },
      { p: 'This episode sets the foundation for the rest of the series.' },
      { p: 'Come curious and leave reframed!' },
    ],
  },
  {
    slug: 'ceo-of-self-the-nuances-of-being-your-authentic-self',
    title: 'CEO of Self: The Nuances of Being Your Authentic Self',
    date: '2025-11-10',
    season: 1,
    episode: 8,
    durationSec: 2603,
    about: 'Being authentic at work without letting feelings run the show.',
    guest: null,
    youtubeId: 'PUeGWmT0ilg',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/18113073-ceo-of-self-the-nuances-of-being-your-authentic-self.mp3',
    notes: [
      {
        p: 'In this episode of The Better Mind Podcast, we unpack what it truly means to be the CEO of yourself — and how authenticity plays a deeper role within teams, organizations, relationships and high-performance environments. Authenticity isn’t just about being yourself and being however you feel; it’s about understanding how your individual identity integrates into the collective whole. We dive into the tension between personal expression and team cohesion, and how effective leaders learn to balance both. This episode challenges you to think differently about self-awareness, responsibility, and what it means to truly operate as one unit.',
      },
      {
        p: 'Because when you realize that someone else’s success is tethered to how you show up — that’s when performance, purpose, and authenticity align.',
      },
    ],
  },
  {
    slug: 'the-power-and-pitfalls-of-self-awareness',
    title: 'The Power (and Pitfalls) of Self-Awareness',
    date: '2025-10-27',
    season: 1,
    episode: 7,
    durationSec: 3162,
    about: 'When self-awareness helps, and when it holds you back.',
    guest: null,
    youtubeId: 'Y2J3kA2KUv0',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/18066034-the-power-and-pitfalls-of-self-awareness.mp3',
    notes: [
      { p: 'How well do you really know yourself — right now?' },
      {
        p: 'In this episode of The Better Mind Podcast powered by NESTRE™, Dr. Tommy Shavers and Chloe DeLuca talk about the power of self-awareness and why being honest about where you are is key to becoming who you’re meant to be. They explore how self-awareness shapes your relationships, mindset, and growth. You are more than able',
      },
      { p: 'Come curious, and leave reframed.' },
    ],
  },
  {
    slug: 'imposter-syndrome-reframed',
    title: 'Imposter Syndrome Reframed',
    date: '2025-09-29',
    season: 1,
    episode: 6,
    durationSec: 2014,
    about: 'Why imposter feelings show up and how to reframe them.',
    guest: null,
    youtubeId: 'S0kSfJ5u1iY',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/17905216-imposter-syndrome-reframed.mp3',
    notes: [
      {
        p: 'On this episode of The Better Mind Podcast – powered by NESTRE™, Dr. Tommy Shavers and co-host Chloe DeLuca take on one of the most common but rarely discussed challenges: imposter syndrome. Together, they break down where it comes from, why high achievers and everyday people alike experience it, and how reframing your perspective can transform self-doubt into confidence.',
      },
    ],
  },
  {
    slug: 'failure-reframed',
    title: 'Failure Reframed',
    date: '2025-09-15',
    season: 1,
    episode: 5,
    durationSec: 2849,
    about: 'Why failure is so hard to achieve, and why quitting is the real risk.',
    guest: null,
    youtubeId: 'XmwhfBq5UNg',
    enclosure: 'https://www.buzzsprout.com/2514540/episodes/17830972-failure-reframed.mp3',
    notes: [
      {
        p: 'What does failure mean to you, and how often are you using this word to describe yourself or your efforts?',
      },
      {
        p: 'Have you eve thought of failure being hard to achieve? In this episode, Chloe DeLuca & Dr. Tommy Shavers discuss what failure really means and unpack how negative self-talk often starts with someone else’s words before it becomes our own. They break down why protecting your headspace matters, the importance of unlearning false narratives, and how to replace them with the truth about who you really are. If you still have breath in your lungs, you are far from over—and the only way you fail at becoming is if you quit. Come curious, and leave reframed!',
      },
    ],
    chapters: [
      { time: '0:00', seconds: 0, title: 'Teaser' },
      { time: '1:50', seconds: 110, title: 'What is failure to Dr.Tommy Shavers' },
      { time: '4:10', seconds: 250, title: 'Failure is not a 0 sum game..' },
      { time: '4:58', seconds: 298, title: 'What is Failure to Chloe DeLuca' },
      { time: '7:46', seconds: 466, title: 'Your brain is the only entity that believes the story you tell it' },
      { time: '10:28', seconds: 628, title: 'You only fail when you are no longer here' },
      { time: '13:24', seconds: 804, title: 'Practical Language to use instead of failure' },
      { time: '18:33', seconds: 1113, title: 'What narrative are you telling yourself?' },
      { time: '18:43', seconds: 1123, title: 'Negative self talk..' },
      { time: '21:55', seconds: 1315, title: 'Self Talk Works' },
      { time: '23:30', seconds: 1410, title: 'Who is in your life to remind you of how amazing you are?' },
      { time: '25:21', seconds: 1521, title: 'Its okay if your uncomfortable' },
      { time: '28:52', seconds: 1732, title: 'You only fail when you quit' },
      { time: '32:38', seconds: 1958, title: 'Chloe reflect on her decision making on The Voice NBC' },
      { time: '35:26', seconds: 2126, title: "Don't Quit - Your not finished" },
      { time: '38:22', seconds: 2302, title: 'Freedom in your thought life' },
    ],
  },
  {
    slug: 'the-unbreakable-mindset',
    title: 'The Unbreakable Mindset, with Dr. Vonda Wright',
    date: '2025-08-19',
    season: 1,
    episode: 4,
    durationSec: 4669,
    about: 'Goals, growth and the mindset of a high performer.',
    guest: 'Dr. Vonda Wright',
    youtubeId: 'QfPLb0UMLC8',
    enclosure: 'https://www.buzzsprout.com/2514540/episodes/17694493-the-unbreakable-mindset.mp3',
    notes: [
      {
        p: 'What is an unbreakable mind? Can you train your mind to become unbreakable, or are you just born with it? In this episode, we answer these questions alongside our first guest on the podcast Dr. Vonda Wright—double–board-certified orthopedic sports surgeon and globally recognized longevity expert—who’s also been a NESTRE client and ambassador for training the mind like we train the body. We dive deep into what building an unbreakable mindset looks like, with the desire to equip you with tools and hope as you continue your journey to better! Come curious and leave reframed! Lets go!',
      },
    ],
    chapters: [
      { time: '0:00', seconds: 0, title: 'The Unbreakable Mindset' },
      { time: '0:06', seconds: 6, title: 'Forshadowing' },
      { time: '0:52', seconds: 52, title: 'Intro' },
      { time: '0:58', seconds: 58, title: 'Tommy x Vonda How They Met' },
      { time: '2:52', seconds: 172, title: 'Vonda x NESTRE Mindset Profile Test Results' },
      { time: '4:29', seconds: 269, title: 'Not All Brains Are The Same' },
      { time: '7:16', seconds: 436, title: 'Background on Vonda' },
      { time: '8:55', seconds: 535, title: 'Surgeon Life is NOT Greys Anatomy' },
      { time: '11:20', seconds: 680, title: 'Books Vonda has Written' },
      { time: '15:27', seconds: 927, title: 'Unbreakable is a Mindset Pivot' },
      { time: '17:50', seconds: 1070, title: '"Vonda Has Hands" - Tommy Shavers' },
      { time: '20:12', seconds: 1212, title: 'Vonda Wright on Spartan Races' },
      { time: '26:35', seconds: 1595, title: 'Menolesence' },
      { time: '28:47', seconds: 1727, title: 'Your brain is the only entity that believes eves the story you tell it' },
      { time: '43:11', seconds: 2591, title: 'Can you be the G.O.A.T at more than 1 thing?' },
      { time: '47:09', seconds: 2829, title: 'Magic vs Mike vs Lebron' },
      { time: '57:25', seconds: 3445, title: '400 m running hurts' },
      { time: '59:58', seconds: 3598, title: 'Doing Hard things makes Life Easier' },
      { time: '1:04:09', seconds: 3849, title: 'We are all Super Human Athletes' },
    ],
  },
  {
    slug: 'create-your-recipe-for-success',
    title: 'Create YOUR Recipe for Success',
    date: '2025-08-04',
    season: 1,
    episode: 3,
    durationSec: 2293,
    about: "Building your own definition of success instead of copying someone else's.",
    guest: null,
    youtubeId: 'jKypfNgiiG8',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/17604006-create-your-recipe-for-success.mp3',
    notes: [
      { p: 'Did you know that you have the power to shape your own success story?' },
      {
        p: 'In this episode, Chloe DeLuca and Dr. Tommy Shavers explore how storytelling, reflection, and intentional role modeling can help you identify the traits and values that matter most to you. Together, they discuss how to build your personal “recipe for success” by pulling inspiration from others and crafting a life that aligns with your purpose.',
      },
    ],
    chapters: [
      { time: '0:00', seconds: 0, title: 'Intro' },
      { time: '1:12', seconds: 72, title: '1 Reframe of The Week' },
      { time: '2:15', seconds: 135, title: 'Carrying the Load of Others' },
      { time: '7:15', seconds: 435, title: 'Breakdown of the game "Partners"' },
      { time: '10:05', seconds: 605, title: 'Confidence in Sharing the Journey' },
      { time: '11:34', seconds: 694, title: 'Corporate Burnout / Making Time for Family' },
      { time: '12:22', seconds: 742, title: 'Create intentional Indicators' },
      { time: '16:10', seconds: 970, title: 'Choosing the People in Your Life to Model After' },
      { time: '16:14', seconds: 974, title: "Tommy's Family Story" },
      { time: '17:28', seconds: 1048, title: 'How to Recognize Healthy Life Patterns in People' },
      { time: '26:24', seconds: 1584, title: 'Who Is Your Mount Rushmore for Every Day Life' },
      { time: '30:57', seconds: 1857, title: 'You Can Create Your Own Success Recipe' },
    ],
  },
  {
    slug: 'controlling-your-perspective',
    title: 'Controlling Your Perspective',
    date: '2025-07-21',
    season: 1,
    episode: 2,
    durationSec: 2235,
    about: "Dr. Shavers's Mental Framing Method.",
    guest: null,
    youtubeId: 'JBphCmhHSNI',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/17535834-controlling-your-perspective.mp3',
    notes: [
      {
        p: 'In this episode of The Better Mind Podcast, we dive into the power of win stacking—how small wins can build momentum even in the face of adversity. Dr. Tommy explores the Mental Framing Method and breaks down the often-heard phrase, “Control what you can control.” What does that really mean, and how can we reframe it in a way that serves our growth?',
      },
      {
        p: 'We talk about the neuroscience behind perspective, and how to stay anchored in the pursuit of better—even when life feels heavy. Whether you’re navigating a personal setback or just looking for practical tools to stay mentally strong, this episode will equip you to shift your mindset, stack your wins, and move forward with intention.',
      },
    ],
    chapters: [
      { time: '0:00', seconds: 0, title: 'Controlling Your Perspective' },
      { time: '2:48', seconds: 168, title: 'NESTRE Mental Framing Method' },
      { time: '4:04', seconds: 244, title: '"Focus on what you can Control" Reframed' },
      { time: '6:22', seconds: 382, title: 'Controlling your inside world' },
    ],
  },
  {
    slug: 'suffering-is-never-for-nothing',
    title: 'Suffering Is Never for Nothing',
    date: '2025-07-07',
    season: 1,
    episode: 1,
    durationSec: 1870,
    about: 'The first episode: growing through hard seasons.',
    guest: null,
    youtubeId: 'LBOd2rt83c0',
    enclosure:
      'https://www.buzzsprout.com/2514540/episodes/17447412-suffering-is-never-for-nothing.mp3',
    notes: [
      { p: 'Let’s Talk About Suffering' },
      { p: 'Welcome to the very first episode of The Better Mind Podcast Powered by NESTRE —' },
      {
        p: 'In this kickoff episode, we get to know more about founder & CEO of NESTRE Dr. Tommy Shavers & professional track and field athlete Chloe DeLuca as they dive into a topic that most people avoid: suffering.',
      },
      {
        p: 'This is a raw, insightful conversation to kick things off — and a taste of what’s to come on The Better Mind Podcast.',
      },
    ],
    chapters: [
      { time: '0:00', seconds: 0, title: 'Intro to Chloe & Dr. Tommy' },
      { time: '3:12', seconds: 192, title: "Chloe's Personal Story" },
      { time: '8:53', seconds: 533, title: 'Growing Through Suffering' },
      { time: '10:00', seconds: 600, title: 'Identity vs Experience' },
      { time: '13:47', seconds: 827, title: 'Losing Self in Suffering.' },
      { time: '14:57', seconds: 897, title: 'We were created to suffer.' },
      { time: '20:01', seconds: 1201, title: 'Who is Your Spotter in Life' },
    ],
  },
]

export const KEY_FACTS = [
  { label: 'Hosts', value: 'Dr. Tommy Shavers (NESTRE founder) and Chloe DeLuca' },
  { label: 'Episodes', value: '17 so far (July 2025 – October 2026)' },
  {
    label: 'Formats',
    value: 'Audio on Apple Podcasts and Spotify; full video episodes and Shorts on YouTube',
  },
  {
    label: 'Series',
    value:
      'Season 1 (mindset conversations, including the four-part Being Human series) and Season 2, The G.O.A.T. Series',
  },
]

export const START_HERE = [
  {
    prompt: "Feel like you don't belong?",
    title: 'Imposter Syndrome Reframed',
    href: '/podcast/imposter-syndrome-reframed',
  },
  { prompt: 'Afraid of failing?', title: 'Failure Reframed', href: '/podcast/failure-reframed' },
  {
    prompt: 'Overthinking everything?',
    title: 'The Power (and Pitfalls) of Self-Awareness',
    href: '/podcast/the-power-and-pitfalls-of-self-awareness',
  },
  {
    prompt: 'Want to hear how champions think?',
    title: 'The G.O.A.T. Series',
    href: '/podcast/episodes#goat',
  },
]

// "About" trio under the episode rail: Chloe's copy, verbatim (Dec 8 round 2).
// The third item links "NESTRE Consultation" to /neuro-labs (see page.tsx).
export const ABOUT = [
  {
    title: 'What is the Better Mind Podcast about?',
    body: 'The Better Mind Podcast is a resource to use to help make better sense of the world we live in every day. Through honest conversations and real lived experiences, host Dr. Tommy Shavers and co-host Chloe DeLuca explore ideas that shape how we see ourselves and our lives. Come curious. Leave reframed.',
  },
  {
    title: 'Who is the podcast for?',
    body: 'This podcast is for anyone who wants to learn something new and be challenged to think differently about everyday life. If you’re open to fresh perspectives, learning, and hearing ideas that will reshape the way you see the world, you’re in the right place.',
  },
]

export const NESTRE_ABOUT = {
  title: 'What is NESTRE Health & Performance?',
  before:
    'NESTRE Health & Performance is a NeuroStrength company that specializes in training and strengthening your mind and brain. If you want to learn more about how your mind and brain prefer to experience the world, a ',
  linkText: 'NESTRE Consultation',
  href: '/neuro-labs',
  after: ' is the place to start.',
}

// "Who hosts the Better Mind Podcast?" (Chloe, Dec 8). Links exactly as she sent
// them: Tommy's LinkedIn, and a Google share link for Chloe that opens her
// Instagram profile.
export const HOST_LINKS = [
  { name: 'Dr. Tommy Shavers', href: 'https://www.linkedin.com/in/drtommyshavers/' },
  { name: 'Chloe DeLuca', href: 'https://share.google/y3DgRrxw1mwy6oZ7A' },
]

// Hub FAQ. "Is Better Mind medical advice?" and "What is on each episode page?"
// were removed from the hub on Chloe's request (Dec 8); the FAQPage JSON-LD in
// hubGraph() is built from this list, so it follows.
export const FAQS = [
  { q: 'Who hosts Better Mind?', a: 'NESTRE founder Dr. Tommy Shavers and Chloe DeLuca.' },
  {
    q: 'Where can I listen?',
    a: 'On Apple Podcasts, Spotify and YouTube, or right here on each episode page.',
  },
  {
    q: 'What is the G.O.A.T. Series?',
    a: 'A season of Better Mind that looks inside the minds of world-class performers. The idea, as Dr. Shavers explains in the first G.O.A.T. episode, is that everyone has their own GOAT within them, and the goal is to become the best version of you.',
  },
]

/** The education-only note under each episode (unchanged; no longer a hub FAQ). */
export const EDUCATION_NOTE =
  "No. Every episode is for education and mindset only. NESTRE doesn't diagnose or treat medical conditions."

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}

export function formatDuration(sec: number): string {
  const total = Math.round(sec / 60)
  const h = Math.floor(total / 60)
  const m = total % 60
  if (h && m) return `${h} hr ${m} min`
  if (h) return `${h} hr`
  return `${m} min`
}

export function isoDuration(sec: number): string {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s ? `${s}S` : ''}`
}

export function episodePath(ep: PodcastEpisode): string {
  return `${HUB_PATH}/${ep.slug}`
}

export function episodeDescription(ep: PodcastEpisode): string {
  const full = `${ep.title}. ${ep.about}`
  return full.length <= 160 ? full : ep.about
}

export function notesText(ep: PodcastEpisode): string {
  return ep.notes.map((block) => ('p' in block ? block.p : block.ul.join('; '))).join('\n\n')
}

export function getEpisode(slug: string): PodcastEpisode | undefined {
  return EPISODES.find((ep) => ep.slug === slug)
}

export function seasons(): {
  id: string
  title: string
  dek?: string
  episodes: PodcastEpisode[]
}[] {
  return [
    {
      id: 'goat',
      title: 'Season 2: The G.O.A.T. Series',
      dek: 'Conversations that look inside the minds of world-class performers, so listeners can find what makes their own mind work.',
      episodes: EPISODES.filter((ep) => ep.season === 2),
    },
    {
      id: 'season-1',
      title: 'Season 1: mindset conversations',
      episodes: EPISODES.filter((ep) => ep.season === 1),
    },
  ]
}

/** Newer is the episode published after this one; older is the one before. */
export function neighbors(slug: string): { newer?: PodcastEpisode; older?: PodcastEpisode } {
  const i = EPISODES.findIndex((ep) => ep.slug === slug)
  return { newer: EPISODES[i - 1], older: EPISODES[i + 1] }
}

export function thumbSrc(ep: PodcastEpisode): string {
  return ep.youtubeId ? `/podcast/thumbs/${ep.youtubeId}.jpg` : COVER
}

export function watchUrl(ep: PodcastEpisode): string {
  return ep.youtubeId ? `https://www.youtube.com/watch?v=${ep.youtubeId}` : PODCAST_YOUTUBE
}

export function embedUrl(ep: PodcastEpisode): string | null {
  return ep.youtubeId ? `https://www.youtube-nocookie.com/embed/${ep.youtubeId}?rel=0` : null
}

/** Buzzsprout iframe, used only when an episode has no YouTube video. */
export function buzzsproutPlayer(enclosure: string): string | null {
  const show = enclosure.match(/buzzsprout\.com\/(\d+)\/episodes\/(\d+-[a-z0-9-]+)\.mp3/i)
  if (!show) return null
  return `https://www.buzzsprout.com/${show[1]}/${show[2]}?client_source=small_player&iframe=true`
}

function json(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function jsonLd(data: object): { __html: string } {
  return { __html: json(data) }
}

function seriesNode() {
  return {
    '@type': 'PodcastSeries',
    '@id': podcastSeriesId(),
    name: 'Better Mind',
    description: HUB_INTRO,
    url: abs(HUB_PATH),
    webFeed: PODCAST_FEED,
    image: abs(COVER),
    inLanguage: 'en-US',
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    sameAs: [PODCAST_APPLE, PODCAST_SPOTIFY, PODCAST_YOUTUBE],
    actor: HOST_ACTORS,
  }
}

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  }
}

export function hubGraph() {
  const url = abs(HUB_PATH)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      seriesNode(),
      {
        '@type': 'ItemList',
        '@id': `${url}#episodes`,
        name: 'Better Mind episodes',
        numberOfItems: EPISODES.length,
        itemListElement: EPISODES.map((ep, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: ep.title,
          url: abs(episodePath(ep)),
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: HUB_TITLE,
        description: HUB_DESCRIPTION,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': podcastSeriesId() },
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-US',
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Better Mind', path: HUB_PATH },
      ]),
    ],
  }
}

export function episodeGraph(ep: PodcastEpisode) {
  const path = episodePath(ep)
  const url = abs(path)
  const actors = ep.guest
    ? [...HOST_ACTORS, { '@type': 'Person' as const, name: ep.guest }]
    : HOST_ACTORS
  const videoId = `${url}#video`
  const embed = embedUrl(ep)
  const video = embed
    ? {
        '@type': 'VideoObject',
        '@id': videoId,
        name: ep.title,
        description: notesText(ep),
        thumbnailUrl: abs(thumbSrc(ep)),
        uploadDate: ep.date,
        embedUrl: embed,
        contentUrl: watchUrl(ep),
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-US',
      }
    : null
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'PodcastEpisode',
        '@id': `${url}#episode`,
        name: ep.title,
        url,
        description: notesText(ep),
        datePublished: ep.date,
        duration: isoDuration(ep.durationSec),
        episodeNumber: ep.episode,
        inLanguage: 'en-US',
        image: abs(thumbSrc(ep)),
        partOfSeries: { '@id': podcastSeriesId() },
        partOfSeason: {
          '@type': 'PodcastSeason',
          seasonNumber: ep.season,
          name: ep.season === 2 ? 'Season 2: The G.O.A.T. Series' : 'Season 1',
          partOfSeries: { '@id': podcastSeriesId() },
        },
        associatedMedia: {
          '@type': 'AudioObject',
          contentUrl: ep.enclosure,
          encodingFormat: 'audio/mpeg',
        },
        actor: actors,
        ...(video ? { video: { '@id': videoId } } : {}),
      },
      ...(video ? [video] : []),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: ep.title,
        description: episodeDescription(ep),
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${url}#episode` },
        publisher: { '@id': ORG_ID },
        inLanguage: 'en-US',
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Better Mind', path: HUB_PATH },
        { name: ep.title, path },
      ]),
    ],
  }
}

export function podcastSitemapEntries(): MetadataRoute.Sitemap {
  const latest = EPISODES[0]?.date
  return [
    {
      url: abs(HUB_PATH),
      lastModified: latest ? new Date(`${latest}T12:00:00Z`) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: abs(EPISODES_PATH),
      lastModified: latest ? new Date(`${latest}T12:00:00Z`) : new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    ...EPISODES.map((ep) => ({
      url: abs(episodePath(ep)),
      lastModified: new Date(`${ep.date}T12:00:00Z`),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ]
}
