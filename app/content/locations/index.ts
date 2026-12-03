import type { Article, ArticleSection } from '../types';
import { southCentralArticles } from './south-central';
import { westernArticles } from './western';
import { easternArticles } from './eastern';
import { thaneNaviArticles } from './thane-navi';
import { northOutstationArticles } from './north-outstation';
import { southMumbaiMore } from './more/south-mumbai';
import { southMumbaiMore2 } from './more/south-mumbai-2';
import { southMumbaiMore3 } from './more/south-mumbai-3';
import { centralMumbaiMore } from './more/central-mumbai';
import { centralMumbaiMore2 } from './more/central-mumbai-2';
import { centralMumbaiMore3 } from './more/central-mumbai-3';
import { westernMore } from './more/western';
import { westernMore2 } from './more/western-2';
import { westernMore3 } from './more/western-3';
import { westernMore4 } from './more/western-4';
import { easternMore } from './more/eastern';
import { easternMore2 } from './more/eastern-2';
import { easternMore3 } from './more/eastern-3';
import { thaneMore } from './more/thane';
import { thaneMore2 } from './more/thane-2';
import { naviMumbaiMore } from './more/navi-mumbai';
import { naviMumbaiMore2 } from './more/navi-mumbai-2';
import { northMore } from './more/north';
import { northMore2 } from './more/north-2';
import { finalMore } from './more/final';

const base: Record<string, Article> = {
  ...southCentralArticles,
  ...westernArticles,
  ...easternArticles,
  ...thaneNaviArticles,
  ...northOutstationArticles,
};

/** Additional, area-specific sections appended after each area's base article. */
const sources: Record<string, ArticleSection[]>[] = [
  southMumbaiMore,
  southMumbaiMore2,
  southMumbaiMore3,
  centralMumbaiMore,
  centralMumbaiMore2,
  centralMumbaiMore3,
  westernMore,
  westernMore2,
  westernMore3,
  westernMore4,
  easternMore,
  easternMore2,
  easternMore3,
  thaneMore,
  thaneMore2,
  naviMumbaiMore,
  naviMumbaiMore2,
  northMore,
  northMore2,
  finalMore,
];
const more: Record<string, ArticleSection[]> = {};
for (const src of sources)
  for (const [slug, secs] of Object.entries(src)) more[slug] = [...(more[slug] ?? []), ...secs];

/** Joins base and extra sections, merging any that share a heading and keeping booking notes last. */
const isBookingHeading = (h: string) => /^Booking/.test(h);

function combine(a: Article, extra: ArticleSection[]): Article {
  const merged: ArticleSection[] = [];
  for (const sec of [...a.sections, ...extra]) {
    const same = merged.find((m) => m.h === sec.h);
    if (same) {
      if (isBookingHeading(sec.h)) {
        if (sec.p.join(" ").length > same.p.join(" ").length) same.p = [...sec.p];
        continue;
      }
      same.p = [...same.p, ...sec.p];
      if (sec.list) same.list = [...(same.list ?? []), ...sec.list];
    } else merged.push({ ...sec, p: [...sec.p], list: sec.list ? [...sec.list] : undefined });
  }
  // Several sources may add a short "how to book" note; keep only the fullest one, at the end.
  const isBooking = (sec: ArticleSection) =>
    /^(Booking|Getting to|Getting a technician|Reaching|Quick visits|Quick service|How quickly|Close to our|Right next door|Five minutes from|Our team in)/.test(sec.h);
  const size = (sec: ArticleSection) => sec.p.join(" ").length;
  const booking = merged.filter(isBooking).sort((x, y) => size(y) - size(x))[0];
  return { ...a, sections: [...merged.filter((x) => !isBooking(x)), ...(booking ? [booking] : [])] };
}

export const locationArticles: Record<string, Article> = Object.fromEntries(
  Object.entries(base).map(([slug, a]) => [slug, combine(a, more[slug] ?? [])]),
);
