export function newerMobileRelease(data: unknown, current: string) {
  if (!data || typeof data !== 'object') throw Error('Invalid release');
  const {edition, version, prerelease, tag, file, url} = data as Record<string,unknown>;
  if (edition !== 'android' || prerelease !== false || file !== 'GlowTV.apk' ||
      typeof version !== 'string' || !/^\d{1,6}\.\d{1,6}\.\d{1,6}$/.test(version) ||
      (tag !== 'android-v'+version && tag !== 'glowtv-v'+version) ||
      url !== 'https://github.com/nhshajib/NodeCast/releases/download/'+tag+'/GlowTV.apk')
    throw Error('Invalid Android release');
  const installed = current.split('.').map(Number);
  for (const [i,part] of version.split('.').map(Number).entries()) {
    if (part !== installed[i]) return part > installed[i] ? {version,url} : null;
  }
  return null;
}
