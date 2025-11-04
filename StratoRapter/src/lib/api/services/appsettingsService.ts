import type { AppSettingMap } from '$lib/api/types/schemaAliases';
import { ApiCall } from '../generated/apiCall';
import { log } from '$lib/utils';

export class AppSettingService {
  private apiCall: ApiCall;
  constructor(apiCall: ApiCall) {
    this.apiCall = apiCall;
  }

  /**
   *
   * @returns
   */
  async fetchAll(): Promise<AppSettingMap> {
    const data = await this.apiCall.get_All();
    log('debug', JSON.stringify(data));
    return data as AppSettingMap;
  }
}
