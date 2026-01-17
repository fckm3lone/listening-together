import { RedisPubSub } from 'graphql-redis-subscriptions';
import { PubSub } from 'graphql-subscriptions';
import Redis from 'ioredis';

export const PUB_SUB = Symbol('PUB_SUB');

export const pubSubProvider = {
  provide: PUB_SUB,
  useFactory: () => {
    const url = process.env.REDIS_URL;
    if (!url) throw new Error('Redis url is not set');

    const publisher = new Redis(url);
    const subscriber = new Redis(url);

    return new RedisPubSub({
      publisher,
      subscriber,
    });
  },
};
