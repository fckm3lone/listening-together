import { Injectable } from '@nestjs/common';
import { CreateYoutubeInput } from './dto/create-youtube.input';
import { UpdateYoutubeInput } from './dto/update-youtube.input';
import { RedisService } from 'src/redis/redis.service';
import { createHash } from 'crypto';
import { title } from 'process';

type SearchArgs = {
  term: string;
  limit?: number;
  pageToken?: string;
  regionCode?: string;
  relevanceLanguage?: string;
  onlyMusic?: boolean;
};

@Injectable()
export class YoutubeService {
  constructor(private readonly redis: RedisService) {}

  private apiKey = process.env.YOUTUBE_API_KEY!;

  private hashKey(obj: any) {
    return createHash('sha1').update(JSON.stringify(obj)).digest('hex');
  }

  // КЛЮЧ ДЛЯ ХРАНЕНИЯ РЕЗУЛЬТАТОВ ПОИСКА
  private searchCacheKey(params: any) {
    return `yt:search:${this.hashKey(params)}`;
  }

  // КЛЮЧ ДЛЯ ХРАНЕНИЯ ДЕТАЛЕЙ ВИДЕО
  private videoCacheKey(id: string) {
    return `yt:video:${id}`;
  }

  // FETCH запрос на YOUTUBE API V3
  private async ytFetch(path: string, params: Record<string, string>) {
    if (!this.apiKey) throw new Error('YOUTUBE_API_KEY is not set');

    const url = new URL(`https://www.googleapis.com/youtube/v3/${path}`);
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    url.searchParams.set('key', this.apiKey);

    const res = await fetch(url.toString());
    if (!res.ok)
      throw new Error(`Youtube API error ${res.status}: ${await res.text()}`);

    return res.json();
  }

  // ПРЕОБРАЗОВАНИЕ ДЛИТЕЛЬНОСТИ ВИДЕО В СЕКУНДЫ
  private iso8601ToSeconds(d: string): number {
    const m = d.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    const h = Number(m?.[1] ?? 0);
    const min = Number(m?.[2] ?? 0);
    const s = Number(m?.[3] ?? 0);
    return h * 3600 + min * 60 + s;
  }

  // РЕАЛИЗАЦИЯ ПОИСКА ВИДЕО
  async search(args: SearchArgs) {
    const limit = args.limit ?? 10;

    const paramsForCache: SearchArgs = {
      term: args.term,
      limit,
      pageToken: args.pageToken ?? '',
      regionCode: args.regionCode ?? process.env.YOUTUBE_DEFAULT_REGION ?? 'US',
      relevanceLanguage:
        args.relevanceLanguage ?? process.env.YOUTUBE_DEFAULT_LANGUAGE ?? 'en',
      onlyMusic: !!args.onlyMusic,
    };

    const cacheKey = this.searchCacheKey(paramsForCache);
    const cached = await this.redis.get(cacheKey);
    if (cached) return JSON.parse(cached);

    const json = await this.ytFetch('search', {
      part: 'snippet',
      q: args.term,
      type: 'video',
      maxResults: String(Math.min(limit, 50)),
      pageToken: args.pageToken ?? '',
      regionCode: args.regionCode ?? process.env.YOUTUBE_DEFAULT_REGION ?? 'US',
      relevanceLanguage:
        args.relevanceLanguage ?? process.env.YOUTUBE_DEFAULT_LANGUAGE ?? 'en',
      videoCategoryId: args.onlyMusic ? '10' : '',
    });

    const baseItems = (json.items ?? [])
      .map((it: any) => ({
        id: it?.id?.videoId as string,
        title: it?.snippet?.title as string,
        channelTitle: it?.snippet?.channelTitle as string,
        thumbnailUrl:
          it?.snippet?.thumbnails?.high?.url ||
          it?.snippet?.thumbnails?.medium?.url ||
          it?.snippet?.thumbnails?.default?.url,
      }))
      .filter((x: any) => !!x.id);

    const result = {
      items: baseItems,
      nextPageToken: json.nextPageToken,
    };

    await this.redis.set(cacheKey, JSON.stringify(result), 60 * 10);

    return result;
  }

  // ПОЛУЧИТЬ ВСЕ META-ДАННЫЕ ВИДЕО
  async getVideoById(id: string) {
    const json = await this.ytFetch('videos', {
      part: 'snippet, contentDetails',
      id,
    });

    const v = json?.items?.[0];
    if (!v) return null;

    const durationSec = v?.contentDetails?.duration
      ? this.iso8601ToSeconds(v.contentDetails.duration)
      : undefined;

    const s = v?.snippet;
    const thumbnailUrl =
      s?.thumbnails?.high?.url ||
      s?.thumbnails?.medium?.url ||
      s?.thumbnails?.default?.url;

    return {
      id,
      title: s.title,
      channelTitle: s.channelTitle,
      thumbnailUrl,
      durationSec,
    };
  }
}
