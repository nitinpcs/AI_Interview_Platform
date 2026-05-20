const BASE_URL = "http://localhost:8080";

interface RequestOptions extends RequestInit {
  params?: Record<string, string>;
}

class ApiService {
  private static getAccessToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem("accessToken");
    }
    return null;
  }

  private static getRefreshToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem("refreshToken");
    }
    return null;
  }

  private static setAccessToken(token: string) {
    if (typeof window !== "undefined") {
      localStorage.setItem("accessToken", token);
    }
  }

  private static logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
  }

  public static async request<T = any>(
    path: string,
    options: RequestOptions = {}
  ): Promise<T> {
    let url = `${BASE_URL}${path}`;

    if (options.params) {
      const searchParams = new URLSearchParams();
      Object.entries(options.params).forEach(([key, val]) => {
        searchParams.append(key, val);
      });
      url += `?${searchParams.toString()}`;
    }

    const headers = new Headers(options.headers || {});
    const token = this.getAccessToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    const config: RequestInit = {
      ...options,
      headers,
    };

    let response = await fetch(url, config);

    // Dynamic JWT Token renewal trigger
    if (response.status === 401 || response.status === 403) {
      const refreshToken = this.getRefreshToken();
      if (refreshToken) {
        try {
          const refreshUrl = `${BASE_URL}/api/auth/refresh?refreshToken=${encodeURIComponent(
            refreshToken
          )}`;
          const refreshRes = await fetch(refreshUrl, { method: "POST" });
          if (refreshRes.ok) {
            const newAccessToken = await refreshRes.text();
            this.setAccessToken(newAccessToken);
            headers.set("Authorization", `Bearer ${newAccessToken}`);
            response = await fetch(url, config);
          } else {
            this.logout();
          }
        } catch (e) {
          this.logout();
        }
      } else {
        this.logout();
      }
    }

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `Request failed with status ${response.status}`);
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return response.json();
    }
    return (await response.text()) as any;
  }

  public static get<T = any>(path: string, options?: RequestOptions) {
    return this.request<T>(path, { ...options, method: "GET" });
  }

  public static post<T = any>(path: string, body?: any, options?: RequestOptions) {
    const headers = new Headers(options?.headers || {});
    let requestBody = body;

    if (body && !(body instanceof FormData)) {
      headers.set("Content-Type", "application/json");
      requestBody = JSON.stringify(body);
    }

    return this.request<T>(path, {
      ...options,
      method: "POST",
      headers,
      body: requestBody,
    });
  }

  public static put<T = any>(path: string, body?: any, options?: RequestOptions) {
    const headers = new Headers(options?.headers || {});
    let requestBody = body;

    if (body && !(body instanceof FormData)) {
      headers.set("Content-Type", "application/json");
      requestBody = JSON.stringify(body);
    }

    return this.request<T>(path, {
      ...options,
      method: "PUT",
      headers,
      body: requestBody,
    });
  }
}

export default ApiService;
