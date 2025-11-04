import { get } from 'svelte/store';
import { ApiCall } from './generated/apiCall';
import { ApiCallHelper } from './generated/helpers';
import { AppSettingService } from './services/appsettingsService';
import { baseUrlStore } from '$lib/configFile/store';

export class ApiClient {
  private readonly apiRaw: ApiCall;
  private helper: ApiCallHelper;
  public readonly services: { appDynamicSetting: AppSettingService };

  /*
  コンフィグファイルからの値の取得
  APICall, APIHelperのインスタンス化
  各サービスのインスタンス化
  */
  constructor() {
    const base: string = get(baseUrlStore);
    if (!base) {
      throw new Error('API base URL is not Define');
    }

    //TODO:ApiCallHelperのトークンは今は未実装
    this.helper = new ApiCallHelper(base, '');
    this.apiRaw = new ApiCall(this.helper);
    this.services = {
      appDynamicSetting: new AppSettingService(this.apiRaw),
    };
  }
}
