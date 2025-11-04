export class ApiCallHelper {
  public token: string;
  public baseUrl: string;

  constructor(baseUrl: string, token: string) {
    this.token = token;
    this.baseUrl = baseUrl;
  }
  /**
   * OpenAPIのパス文字列に、{id} のようなパラメータを埋め込む
   */
  public buildPath(path: string, params?: Record<string, string>): string {
    if (!params) return path;
    return Object.entries(params).reduce(
      (acc, [key, value]) => acc.replace(`{${key}}`, encodeURIComponent(value)),
      path,
    );
  }

  /**
   * クエリパラメータをURLSearchParamsに変換して付加する
   */
  public buildQuery(query?: Record<string, string | number | boolean>): string {
    if (!query) return '';
    const q = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
      q.append(key, String(value));
    }
    return `?${q.toString()}`;
  }

  //TODO:jwtトークンの処理は仮実装中。
  private buildHeaders(): HeadersInit {
    const headers: HeadersInit = { 'Content-Type': 'application/json' };
    if (this.token) headers.Authorization = `Bearer ${this.token}`;
    return headers;
  }

  public buildUrl(path: string): string {
    // path は /v1/foo のような相対パスと想定
    return `${this.baseUrl}${path}`;
  }
}
