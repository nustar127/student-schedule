export const SERVER_URL = 'http://localhost:3000';

export async function request<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${SERVER_URL}/api${path}`, init);
  } catch {
    throw new Error(
      'Сервер недоступен. Проверьте, что он запущен.'
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      typeof data?.error === 'string'
        ? data.error
        : `Сервер вернул код ${response.status}`;

    throw new Error(message);
  }

  return data as T;
}

function sendJson<T>(
  method: string,
  path: string,
  body: unknown
): Promise<T> {
  return request<T>(path, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
}

export function postJson<T>(
  path: string,
  body: unknown
): Promise<T> {
  return request<T>(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
}

export function patchJson<T>(
  path: string,
  body: unknown
): Promise<T> {
  return sendJson<T>('PATCH', path, body);
}