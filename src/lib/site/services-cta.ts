import {
  contentImage,
  contentObject,
  contentText,
  editorialDestination,
} from './normalize';
import type { RuntimeConfig } from './runtime-content';

export interface ServicesCta {
  title: string;
  description: string;
  icon?: ReturnType<typeof contentImage>;
  button?: { label: string; href: string };
}

function readButton(card: Record<string, unknown>) {
  const label = contentText(card.buttonText);
  const url = contentText(card.buttonUrl);
  if (!label || !url) return undefined;
  try {
    return { label, href: editorialDestination(url, true) };
  } catch {
    return undefined;
  }
}

export function readServicesCta(
  value: unknown,
  production: boolean,
): ServicesCta | null {
  const data = contentObject(value);
  if (data.schemaVersion !== 1) throw new Error('INVALID_SERVICES_CTA');
  if (data.card === null) return null;
  const card = contentObject(data.card);
  if (typeof card.title !== 'string' || typeof card.description !== 'string')
    throw new Error('INVALID_SERVICES_CTA');
  const title = contentText(card.title);
  const description = contentText(card.description);
  const button = readButton(card);
  if (!title && !description && !button) return null;
  return {
    title,
    description,
    button,
    icon: contentImage({ node: card.icon }, production),
  };
}

export async function requestServicesCta(
  config: RuntimeConfig,
  signal?: AbortSignal,
): Promise<ServicesCta | null> {
  const timeout = AbortSignal.timeout(5000);
  const response = await fetch(
    new URL('services-cta', config.contactEndpoint),
    {
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    },
  );
  if (
    !response.ok ||
    !response.headers.get('content-type')?.includes('application/json')
  )
    throw new Error('SERVICES_CTA_UNAVAILABLE');
  return readServicesCta(await response.json(), config.production);
}
