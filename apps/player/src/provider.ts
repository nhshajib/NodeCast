import { safeHeaders } from './libraryPreferences.ts';
export type Provider = { kind: 'xtream' | 'm3u'; headers?: Record<string, string>; localText?: string; name: string; address: string; username: string; password: string };
export type Section = 'live' | 'movies' | 'series';
export type Media = {
  id: string; name: string; group: string; logo?: string; artwork?: number; url?: string;
  playbackURLs?: string[]; externalURL?: string; headers?: Record<string, string>;
  archiveDays?:number; catchup?:boolean; /** Provider-reported time the title was added (ms). Absent when the provider gives none. */ added?: number; accessGroup?: string; epgId?: string; seriesId?: string; kind: Section; containerExtension?: string; streamId?: string; description?: string; rating?: string;
};
export class ProviderError extends Error {
  status?: number;
  constructor(message: string, status?: number) { super(message); this.status = status; }
}

export function httpURL(value: string, base?: string): string {
  try {
    const url = base ? new URL(value.trim(), base) : new URL(value.trim());
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) throw new Error();
    return url.href;
  } catch { throw new ProviderError('Enter a complete HTTP or HTTPS URL.'); }
}
function artwork(value: unknown, base?: string): string | undefined {
  if (typeof value !== 'string' || !value.trim()) return;
  try { return httpURL(value, base); } catch { return; }
}
export function normalizeProvider(provider: Provider): Provider {
  safeHeaders(provider.headers);
  if (provider.localText !== undefined) {
    if (provider.kind !== 'm3u' || typeof provider.localText !== 'string' || provider.localText.length > 400000) throw new ProviderError('Local playlist is too large. Use a playlist link instead.');
    if(provider.localText.split(/\r\n|\r|\n/).some(line=>line.trim()&&!line.trim().startsWith('#')&&!/^https?:\/\//i.test(line.trim())))throw new ProviderError('Local files need complete HTTP/HTTPS stream URLs. Use a playlist URL for relative paths.');
    parseM3U(provider.localText, 'https://import.invalid/');
    return { ...provider, address:'https://import.invalid/', name: provider.name.trim() || 'Imported playlist' };
  }
  const address = new URL(httpURL(provider.address));
  if (provider.kind === 'xtream') {
    if (!provider.username.trim() || !provider.password) throw new ProviderError('Enter your provider username and password.');
    address.pathname = address.pathname.replace(/\/(player_api|get)\.php\/?$/i, '').replace(/\/$/, '');
    address.search = '';
    address.hash = '';
  }
  return { ...provider, address: address.href, name: provider.name.trim() || (provider.kind === 'm3u' ? 'My playlist' : 'My IPTV'), username: provider.username.trim() };
}

// Recognize a provider export link only when the user explicitly chooses to use it.
export function importXtreamLink(value: string): Pick<Provider, 'address' | 'username' | 'password'> | null {
  try {
    const url = new URL(httpURL(value));
    if (!/\/(get|player_api)\.php\/?$/i.test(url.pathname)) return null;
    const username = url.searchParams.get('username'), password = url.searchParams.get('password');
    if (!username || !password) return null;
    url.pathname = url.pathname.replace(/\/(get|player_api)\.php\/?$/i, ''); url.search = ''; url.hash = '';
    return { address: url.href, username, password };
  } catch { return null; }
}

// Stable non-secret identifier for UI preferences; never persist playlist URLs in AsyncStorage.
function opaqueID(value: string): string {
  let a = 2166136261, b = 5381;
  for (let i = 0; i < value.length; i++) { a = Math.imul(a ^ value.charCodeAt(i), 16777619); b = Math.imul(b, 33) ^ value.charCodeAt(i); }
  return `${(a >>> 0).toString(36)}${(b >>> 0).toString(36)}`;
}

export function parseM3U(text: string, base: string): Media[] {
  const items: Media[] = [];
  let metadata: { name: string; group: string; logo?: string; id?: string } | undefined;
  let groupOverride: string | undefined;
  let streamHeaders: Record<string, string> = {};
  if (!/^#EXTM3U/i.test(text.trimStart().replace(/^\uFEFF/, ''))) {
    throw new ProviderError('This link did not return an M3U playlist. Use the full playlist URL.');
  }
  if (/^#EXT-X-(TARGETDURATION|STREAM-INF|MEDIA-SEQUENCE|MEDIA):/m.test(text)) {
    throw new ProviderError('This is a single HLS stream, not a channel playlist. Add your provider’s M3U channel list instead.');
  }
  for (const raw of text.replace(/^\uFEFF/, '').split(/\r\n|\n|\r/)) {
    const line = raw.trim();
    if (/^#EXTINF:/i.test(line)) {
      const attrs: Record<string, string> = {};
      for (const match of line.matchAll(/([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) attrs[match[1].toLowerCase()] = match[2] ?? match[3];
      let quote = '', delimiter = -1;
      for (let i = 0; i < line.length; i++) {
        if ((line[i] === '"' || line[i] === "'") && (!quote || quote === line[i])) quote = quote ? '' : line[i];
        if (line[i] === ',' && !quote) { delimiter = i; break; }
      }
      metadata = { name: (delimiter >= 0 ? line.slice(delimiter + 1) : attrs['tvg-name'])?.trim() || 'Unnamed channel',
        group: attrs['group-title'] || 'Uncategorized', logo: artwork(attrs['tvg-logo'], base), id: attrs['tvg-id'] };
      groupOverride = undefined; streamHeaders = {};
    } else if (/^#EXTVLCOPT:http-(user-agent|referrer)=/i.test(line)) {
      const match = line.match(/^#EXTVLCOPT:http-(user-agent|referrer)=(.*)$/i);
      const value = match?.[2]?.trim();
      if (value && value.length <= 1000 && !/[\r\n]/.test(value)) streamHeaders[match![1].toLowerCase() === 'user-agent' ? 'User-Agent' : 'Referer'] = value;
    } else if (line.startsWith('#EXTGRP:')) {
      groupOverride = line.slice(8).trim();
    } else if (line && !line.startsWith('#')) {
      try {
        const url = httpURL(line, base);
        const kind: Section = /\.(mp4|mkv|mov|avi|m4v)$/i.test(new URL(url).pathname) ? 'movies' : 'live';
        items.push({ id: `m3u:${opaqueID(url)}`, name: metadata?.name || 'Unnamed stream',
          group: groupOverride || metadata?.group || 'Uncategorized', epgId: metadata?.id, logo: metadata?.logo, url, kind, ...(Object.keys(streamHeaders).length ? { headers: { ...streamHeaders } } : {}) });
      } catch { /* Non-HTTP media is unsupported by the native player. */ }
      metadata = undefined; groupOverride = undefined; streamHeaders = {};
    }
  }
  // Duplicate entries otherwise create duplicate React keys and favorites.
  return [...new Map(items.map(item => [item.id, item])).values()];
}

type Row = Record<string, unknown>;
const asRows = (value: unknown): Row[] => {
  if (!Array.isArray(value)) throw new ProviderError('The provider returned an unexpected library response.');
  return value.filter((item): item is Row => !!item && typeof item === 'object' && !Array.isArray(item));
};
async function request(url: string, signal?: AbortSignal, format: 'json' | 'text' = 'json', timeoutMs = 30000, headers?: Record<string, string>): Promise<any> {
  const timeout = new AbortController();
  const abort = () => timeout.abort();
  if (signal?.aborted) timeout.abort();
  else signal?.addEventListener('abort', abort, { once: true });
  const timer = setTimeout(abort, timeoutMs);
  try {
    const response = await fetch(url, { signal: timeout.signal, headers: safeHeaders(headers) });
    if (!response.ok) throw new ProviderError(`The provider returned HTTP ${response.status}. Check your connection details.`, response.status);
    return format === 'text' ? await response.text() : await response.json();
  } catch (error) {
    if (signal?.aborted) throw new ProviderError('Connection cancelled.');
    if (error instanceof ProviderError) throw error;
    throw new ProviderError(timeout.signal.aborted ? 'The provider took too long to respond. Try again.' : 'Could not read the provider response. Check the URL, internet connection, or VPN required by your provider.');
  } finally {
    clearTimeout(timer); signal?.removeEventListener('abort', abort);
  }
}
export function apiURL(provider: Provider, action?: string, extras: Record<string, string> = {}): string {
  const url = new URL(provider.address);
  url.pathname = `${url.pathname.replace(/\/$/, '')}/player_api.php`;
  url.search = '';
  url.searchParams.set('username', provider.username);
  url.searchParams.set('password', provider.password);
  if (action) url.searchParams.set('action', action);
  for (const [key, value] of Object.entries(extras)) url.searchParams.set(key, value);
  return url.href;
}
export function streamURL(provider: Provider, type: 'live' | 'movie' | 'series', id: string, ext: string): string {
  const url = new URL(provider.address);
  url.pathname = `${url.pathname.replace(/\/$/, '')}/${[type, provider.username, provider.password, `${id}.${ext}`].map(encodeURIComponent).join('/')}`;
  url.search = ''; url.hash = '';
  return url.href;
}
export async function authenticate(provider: Provider, signal?: AbortSignal): Promise<void> {
  if (provider.kind === 'm3u') return;
  const response = await request(apiURL(provider), signal, 'json', 30000, provider.headers);
  if (String(response?.user_info?.auth) !== '1' || String(response?.user_info?.status).toLowerCase() !== 'active') {
    throw new ProviderError('Login rejected or account inactive. Check your username and password.');
  }
}
/** Xtream timestamps are Unix seconds. Anything implausible is treated as unknown, never as "new". */
export function providerTime(value: unknown): number | undefined {
  const seconds = typeof value === 'number' ? value : typeof value === 'string' && /^\d{9,11}$/.test(value.trim()) ? Number(value) : NaN;
  if (!Number.isFinite(seconds)) return undefined;
  const ms = seconds * 1000;
  return ms > Date.UTC(2005, 0, 1) && ms < Date.now() + 86400000 ? ms : undefined;
}
export async function loadLibrary(provider: Provider, section: Section, signal?: AbortSignal): Promise<Media[]> {
  if (provider.kind === 'm3u') {
    const playlist = provider.localText !== undefined ? { text: provider.localText, base: provider.address } : await loadM3U(provider.address, signal, provider.headers);
    const items = parseM3U(playlist.text, playlist.base);
    if (!items.length) throw new ProviderError('No supported HTTP streams were found in this playlist.');
    return items.map(item => ({ ...item, logo:provider.localText&&item.logo?.startsWith('https://import.invalid/')?undefined:item.logo, headers: { ...safeHeaders(provider.headers), ...item.headers } }));
  }
  const prefix = section === 'movies' ? 'vod' : section;
  const action = section === 'series' ? 'get_series' : `get_${prefix}_streams`;
  const [rawCategories, rawStreams] = await Promise.all([
    // Category lookup is optional; a category endpoint failure should not hide playable content.
    request(apiURL(provider, `get_${prefix}_categories`), signal, 'json', 30000, provider.headers).catch(() => []),
    request(apiURL(provider, action), signal, 'json', 30000, provider.headers),
  ]);
  const categories = new Map(asRows(rawCategories).map(row => [String(row.category_id), String(row.category_name || 'Uncategorized')]));
  return asRows(rawStreams).flatMap(row => {
    const id = row[section === 'series' ? 'series_id' : 'stream_id'];
    if (id == null || typeof row.name !== 'string') return [];
    const ext = typeof row.container_extension === 'string' && /^[a-z\d]+$/i.test(row.container_extension) ? row.container_extension : 'mp4';
    return [{ id: `${section}:${id}`, name: row.name, group: categories.get(String(row.category_id)) || 'Uncategorized',
      archiveDays:section==='live'?((row.tv_archive===true||String(row.tv_archive)==='1')&&Number.isInteger(Number(row.tv_archive_duration))&&Number(row.tv_archive_duration)>0?Math.min(30,Number(row.tv_archive_duration)):0):undefined,
      epgId: typeof row.epg_channel_id === 'string' ? row.epg_channel_id : undefined, headers: safeHeaders(provider.headers), logo: artwork(row.stream_icon || row.cover), kind: section, streamId: String(id),
      description: typeof row.plot === 'string' ? row.plot : undefined,
      rating: row.rating ? String(row.rating) : undefined, containerExtension: section === 'live' ? 'm3u8' : ext, added: providerTime(section === 'series' ? row.last_modified : row.added),
      url: section === 'series' ? undefined : section === 'live' && artwork(row.direct_source) ? artwork(row.direct_source) : streamURL(provider, section === 'live' ? 'live' : 'movie', String(id), section === 'live' ? 'm3u8' : ext),
    }];
  });
}
export async function loadEpisodes(provider: Provider, series: Media, signal?: AbortSignal): Promise<Media[]> {
  const response = await request(apiURL(provider, 'get_series_info', { series_id: series.streamId || '' }), signal, 'json', 30000, provider.headers);
  if (!response?.episodes || typeof response.episodes !== 'object') throw new ProviderError('No episodes were returned for this series.');
  return Object.entries(response.episodes).sort(([a], [b]) => Number(a) - Number(b)).flatMap(([season, episodes]) =>
    asRows(episodes).sort((a,b) => Number(a.episode_num) - Number(b.episode_num)).flatMap(row => {
      if (row.id == null) return [];
      const ext = typeof row.container_extension === 'string' && /^[a-z\d]+$/i.test(row.container_extension) ? row.container_extension : 'mp4';
      return [{ id: `episode:${row.id}`, name: String(row.title || `Episode ${row.episode_num || ''}`), group: `Season ${season}`,
        accessGroup: series.group, headers: safeHeaders(provider.headers), seriesId: series.id, logo: series.logo, kind: 'series' as const, streamId: String(row.id), containerExtension: ext, url: streamURL(provider, 'series', String(row.id), ext) }];
    }));
}

export async function loadNowNext(provider: Provider, streamId: string, signal?: AbortSignal) {
  if (provider.kind !== 'xtream' || !/^\d+$/.test(streamId)) throw new ProviderError('This profile does not provide Xtream guide data.');
  const response = await request(apiURL(provider, 'get_short_epg', { stream_id: streamId, limit: '8' }), signal, 'json', 8000, provider.headers);
  return response?.epg_listings;
}

export async function loadM3U(address: string, signal?: AbortSignal, headers?: Record<string, string>): Promise<{ text: string; base: string }> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) controller.abort(); else signal?.addEventListener('abort', abort, { once: true });
  const timer = setTimeout(abort, 30000);
  try {
    const options: RequestInit = { signal: controller.signal, headers: { Accept: 'application/x-mpegURL, application/vnd.apple.mpegurl, text/plain, */*', ...safeHeaders(headers) } };
    let response = await fetch(address, options);
    // Some IPTV panels reject a generic mobile HTTP client. Retry only these responses once.
    if ([403, 405, 406].includes(response.status) && !controller.signal.aborted && !headers?.['User-Agent']) response = await fetch(address, { ...options, headers: { ...options.headers, 'User-Agent': 'VLC/3.0.21 LibVLC/3.0.21' } });
    if (!response.ok) throw new ProviderError(response.status === 404
      ? 'The playlist link returned HTTP 404: the playlist endpoint was not found. Check the full M3U link, or connect with Xtream Codes instead.'
      : `The playlist server returned HTTP ${response.status}. Check the playlist link and account access.`, response.status);
    const text = await response.text();
    const base = response.url ? httpURL(response.url) : address;
    if (/^\s*</.test(text)) throw new ProviderError('This link returned a web page, not a playlist. Use the direct M3U download link from your provider.');
    return { text, base };
  } catch (error) {
    if (signal?.aborted) throw new ProviderError('Connection cancelled.');
    if (error instanceof ProviderError) throw error;
    throw new ProviderError(controller.signal.aborted ? 'The playlist server took too long to respond. Try again.' : 'Could not download the playlist. Check the link, connection, or VPN required by your provider.');
  } finally { clearTimeout(timer); signal?.removeEventListener('abort', abort); }
}

/** Category-only requests keep family setup light even for large VOD libraries. */
export async function loadCategoryGroups(provider: Provider, signal?: AbortSignal): Promise<string[]> {
  if(provider.kind!=='xtream')return[];
  const results=await Promise.all(['live','vod','series'].map(async prefix=>{
    const rows=await request(apiURL(provider,`get_${prefix}_categories`),signal,'json',10000,provider.headers);
    return asRows(rows).flatMap(row=>typeof row.category_name==='string'?[row.category_name.slice(0,300)]:[]);
  }));
  return [...new Set(results.flat())].slice(0,10000).sort();
}

/** Query account/server metadata only when the user requests archive playback. */
export async function loadServerTimeZone(provider:Provider,signal?:AbortSignal):Promise<string>{
 if(provider.kind!=='xtream')throw new ProviderError('Catch-up currently requires a supported Xtream provider.');
 const data=await request(apiURL(provider),signal,'json',15000,provider.headers);
 if(String(data?.user_info?.auth)!=='1'||String(data?.user_info?.status).toLowerCase()!=='active')throw new ProviderError('Your provider account is inactive or rejected the archive request.');
 const zone=data?.server_info?.timezone;
 if(typeof zone!=='string'||!zone||zone.length>100)throw new ProviderError('Your provider did not report its server time zone. Ask your provider about catch-up support.');
 try{new Intl.DateTimeFormat('en-GB',{timeZone:zone}).format(0)}catch{throw new ProviderError('Your provider returned an unsupported server time zone.');}
 return zone;
}
