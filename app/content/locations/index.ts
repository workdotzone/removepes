import type { Article } from '../types';
import { southCentralArticles } from './south-central';
import { westernArticles } from './western';
import { easternArticles } from './eastern';
import { thaneNaviArticles } from './thane-navi';
import { northOutstationArticles } from './north-outstation';

export const locationArticles: Record<string, Article> = {
  ...southCentralArticles,
  ...westernArticles,
  ...easternArticles,
  ...thaneNaviArticles,
  ...northOutstationArticles,
};
