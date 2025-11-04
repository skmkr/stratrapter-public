import { createNamedStore, createNamedDerivedStore } from '$lib/utils/store';
import type { AppStaticConfigFile as AppStaticConfigFile } from './types';

export const appStaticConfigStore = createNamedStore<AppStaticConfigFile | undefined>(
  'appConfig',
  undefined,
);

export const baseUrlStore = createNamedDerivedStore(
  'baseUrl',
  appStaticConfigStore,
  (cfg, set) => {
    if (cfg) set(cfg.api_domain);
  },
  '',
);
