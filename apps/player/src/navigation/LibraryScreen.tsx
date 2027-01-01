import {categoryList,matchesAny} from '../groups';
import {orderFavoriteGroups} from '../favoriteGroups';
import {plural} from '../formatting';
import {LibrarySkeleton} from '../Skeletons';
import {useAnnouncement} from '../accessibility';
import { Text } from '../Typography';
import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef } from 'react';
import { useWindowDimensions, RefreshControl, ActivityIndicator, FlatList, Keyboard, Platform, ScrollView, TextInput, View } from 'react-native';
import type { ListRenderItem } from 'react-native';
import Pressable from '../FocusPressable';
import RetainedList from '../RetainedList';
import SearchScopeControl from '../SearchScope';
import {actionSize} from './shared';
import { mobileAndroid, androidDesign, useThemeChoice } from '../theme';
import { sortMedia } from '../libraryPreferences';
import { createSearchIndex, searchIndex } from '../catalog';
import { createRankedSearch } from '../catalogQuery';
import { deleteList, resolveSaved, withoutHidden } from '../organization';
import { confirmDestructive } from '../confirmDestructive';
import { features } from '../featureFlags';
import type { Media } from '../provider';
import { Button, Empty, Icon, LiveDot, colors, u } from '../ui';
import { Artwork, s } from './shared';
import { favoritesMode, sectionOf, sections, useNodeCast } from './NodeCastProvider';
import { useTabScrollToTop } from './scrollToTop';
import type { LibraryView } from './types';

const PosterItem = React.memo(function PosterItem({ item, favorite, width, onPlay, onFavorite, onOptions }: { width:number; item: Media; favorite: boolean; onPlay: (item: Media) => void; onFavorite: (item: Media) => void; onOptions: (item: Media) => void }) {
  useThemeChoice();
  return <View style={{ width, maxWidth:width, marginBottom: 24, gap: 8 }}>
    <Pressable accessibilityRole="button" accessibilityLabel={`Open ${item.name}, ${item.kind==='live'?'live, ':''}${item.group}`} accessibilityHint="Touch and hold for lists and more options" accessibilityActions={[{ name: 'longpress', label: 'More options' }]} onAccessibilityAction={() => onOptions(item)} onLongPress={() => onOptions(item)} onPress={() => onPlay(item)} style={{ gap: 8 }}><View style={{ aspectRatio: 0.73, width: '100%', borderRadius: 12, overflow: 'hidden', backgroundColor: colors.pale }}><Artwork item={item} poster /></View><View style={{minHeight:56,paddingRight:48,gap:0}}><Text numberOfLines={2} style={{ fontSize: 14, lineHeight:19,fontWeight: '500', color: colors.text }}>{item.name}</Text><Text numberOfLines={1} style={u.small}>{item.group}</Text></View></Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel={`${favorite ? 'Remove' : 'Add'} ${item.name} ${favorite ? 'from' : 'to'} favorites`} onPress={() => onFavorite(item)} style={{ position: 'absolute', right: 0, bottom: 8, width: actionSize, height: actionSize, borderRadius: 12, backgroundColor: 'transparent', alignItems: 'center', justifyContent: 'center' }}><Icon name={favorite ? 'heart' : 'heart-outline'} size={17} color={mobileAndroid && !favorite ? colors.secondary : colors.link} /></Pressable>
  </View>;
});
const RowItem = React.memo(function RowItem({ item, favorite, demo, onPlay, onFavorite, onOptions }: { item: Media; favorite: boolean; demo: boolean; onPlay: (item: Media) => void; onFavorite: (item: Media) => void; onOptions: (item: Media) => void }) {
  useThemeChoice();
  return <View style={s.mediaRow}>
    <Pressable accessibilityRole="button" accessibilityLabel={`Open ${item.name}, ${item.kind==='live'?'live, ':''}${item.group}`} onPress={() => onPlay(item)} style={[u.row, { flex: 1, gap: 16 }]}><Artwork item={item} /><View style={{ flex: 1, gap: 8 }}><Text numberOfLines={2} style={[u.label, { fontSize: 14, lineHeight: 20 }]}>{item.name}</Text><View style={[u.row, { gap: 8 }]}>{item.kind === 'live' && <LiveDot />}<Text numberOfLines={2} style={[u.small, { flex: 1 }]}>{demo ? (mobileAndroid ? 'Demo library' : 'Public sample') : item.group}</Text></View></View></Pressable>
    {<Pressable accessibilityRole="button" accessibilityLabel={`Options for ${item.name}`} onPress={() => onOptions(item)} style={s.iconAction}><Icon name="ellipsis-horizontal" size={20} color={colors.secondary} /></Pressable>}
    <Pressable accessibilityRole="button" accessibilityLabel={`${favorite ? 'Remove' : 'Add'} ${item.name} ${favorite ? 'from' : 'to'} favorites`} onPress={() => onFavorite(item)} style={s.iconAction}><Icon name={favorite ? 'heart' : 'heart-outline'} size={21} color={favorite ? colors.link : colors.secondary} /></Pressable>
  </View>;
});

/** One library list. Every tab or pushed page owns its view state, so lists never swap content. */
export default function LibraryScreen({ view, tab, nativeSearch=false }: { view: LibraryView; tab?: string; nativeSearch?:boolean }) {
  useThemeChoice();
  const c = useNodeCast();
  const {width,fontScale}=useWindowDimensions();
  const numColumns=Math.max(2,Math.floor((width-2*16+16)/(150+16)));
  const state = c.views[view];
  const set = useCallback((patch: Partial<typeof state>) => c.setView(view, patch), [c.setView, view]);
  const list = useRef<FlatList<Media> | null>(null);
  useTabScrollToTop(tab, list);
  const favorites = favoritesMode(view, state);
  const section = sectionOf(view, state);
  const deferred = useDeferredValue(state.search);
  const searching = !!state.search.trim();
  const allMediaSearch = !favorites && state.scope === 'all' && searching;
  const includeHidden = state.hidden && searching;
  const activeList = favorites && state.list ? c.lists.find(list => list.id === state.list) : undefined;
  const listItems = useMemo(() => activeList ? resolveSaved(activeList.items, c.allItems, c.restrictedGroups, c.familyUnlocked) : null, [activeList, c.allItems, c.restrictedGroups, c.familyUnlocked]);
  const library = useMemo(() => listItems ? listItems.available : favorites ? c.saved : allMediaSearch ? c.allItems : c.allItems.filter(item => item.kind === section), [listItems, favorites, c.saved, allMediaSearch, c.allItems, section]);
  const groups = useMemo(() => orderFavoriteGroups(categoryList(library.filter(item => !matchesAny(item.group,c.hiddenGroups)).map(item => item.group)).sort(),section==='live'?c.favoriteGroups:[]), [library, c.hiddenGroups, c.favoriteGroups, section]);
  const index = useMemo(() => features.rankedSearch?[]:createSearchIndex(library), [library]);
  const sort = c.active?.library?.sort?.[section] || 'provider';
  const searchable = useMemo(()=>favorites||includeHidden?library:withoutHidden(library,c.hiddenItems),[library,c.hiddenItems,favorites,includeHidden]);
  const preparedSearch = useMemo(()=>createRankedSearch(searchable),[searchable]);
  const filtered = useMemo(() => {
    const group = deferred.trim() && state.scope !== 'category' ? 'All' : state.category;
    // Hidden titles leave normal browsing and search; favorites and lists keep them.
    if (features.rankedSearch) return preparedSearch(deferred, group, c.hiddenGroups, favorites || includeHidden, favorites ? 'provider' : sort);
    const found = searchIndex(index, deferred, group, c.hiddenGroups, favorites || includeHidden);
    return favorites ? found : sortMedia(found, sort);
  }, [index, preparedSearch, library, c.hiddenItems, deferred, state.scope, state.category, c.hiddenGroups, favorites, includeHidden, sort]);
  const idleSearch = view === 'search' && !searching;
  const posterLayout = (view === 'watch' || view === 'movies' || view === 'series' || view === 'library') && !favorites && section !== 'live' && !allMediaSearch && fontScale<1.6;
  // A new filter starts at the top. The list itself is not remounted per keystroke.
  const filterKey = `${section}:${state.category}:${deferred}:${state.scope}:${includeHidden}:${state.source}`;
  const firstFilter = useRef(true);
  useEffect(() => { if (firstFilter.current) { firstFilter.current = false; return; } list.current?.scrollToOffset({ offset: 0, animated: false }); }, [filterKey]);
  const favoriteSet = useMemo(() => new Set(c.favorites), [c.favorites]);
  const onOptions = useCallback((item: Media) => c.open({ type: 'item-actions', item }), [c.open]);
  const play = useRef(c.play); play.current = c.play;
  const favorite = useRef(c.toggleFavorite); favorite.current = c.toggleFavorite;
  const onPlay = useCallback((item: Media) => play.current(item), []);
  const onFavorite = useCallback((item: Media) => favorite.current(item), []);
  const renderItem = useCallback<ListRenderItem<Media>>(({ item }) => posterLayout
    ? <PosterItem width={(width-48-(numColumns-1)*16)/numColumns} item={item} favorite={favoriteSet.has(item.id)} onPlay={onPlay} onFavorite={onFavorite} onOptions={onOptions} />
    : <RowItem item={item} favorite={favoriteSet.has(item.id)} demo={c.demo} onPlay={onPlay} onFavorite={onFavorite} onOptions={onOptions} />, [posterLayout, favoriteSet, c.demo, onPlay, onFavorite, onOptions, width, numColumns]);
  const setSearch = (search: string) => set({ search });
  const updated = c.updatedAt[section];
  const age = updated ? Date.now() - new Date(updated).getTime() : Infinity;
  const refreshLabel = c.refreshing ? 'Updating library…' : c.libraryNotice || (updated ? `Updated ${age < 3600000 ? `${Math.max(1, Math.round(age / 60000))} min` : `${Math.round(age / 3600000)} h`} ago` : 'Not refreshed yet');
  // Freshness is news only when something is happening or the library is getting old.
  const showFreshness = c.refreshing || !!c.libraryNotice || (!c.demo && age > 6 * 3600000);
  useAnnouncement(searching?plural(filtered.length,'search result'):'');
  useAnnouncement(refreshLabel);

  return <View style={{ flex: 1, backgroundColor: colors.bg }}>
    {view === 'library' && <View accessibilityRole="tablist" style={[s.segment, { marginTop: 8, marginBottom: 8 }]}>{(['saved', 'movies', 'series'] as const).map(source => {
      const selected = state.source === source;
      return <Pressable key={source} accessibilityRole="tab" accessibilityState={{ selected }} haptic={selected ? undefined : 'selection'} onPress={() => set({ source, search: '', category: 'All' })} style={[s.segmentItem, selected && { backgroundColor: colors.selected }]}><Text style={{ color: selected?colors.selectedText:colors.secondary, fontWeight: selected ? '600' : '500', fontSize: 14 }}>{source === 'saved' ? 'Favorites' : source === 'movies' ? 'Movies' : 'Series'}</Text></Pressable>;
    })}</View>}
    {favorites && c.lists.length > 0 && <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, flexShrink: 0 }} contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingBottom: 8 }}>{[{ id: undefined as string | undefined, name: 'Favorites' }, ...c.lists].map(list => { const selected = state.list === list.id; return <Pressable key={list.id || 'favorites'} accessibilityRole="tab" accessibilityState={{ selected }} haptic={selected ? undefined : 'selection'} onPress={() => set({ list: list.id, search: '', category: 'All' })} style={[s.category, selected && { backgroundColor: colors.selected }]}><Text numberOfLines={1} style={{ color: selected ? colors.selectedText : colors.text, fontSize: 14, fontWeight: selected ? '600' : '500' }}>{list.name}</Text></Pressable>; })}</ScrollView>}
    {activeList && <View style={[u.between, { paddingHorizontal: 16, paddingBottom: 8 }]}><Text style={u.small}>{plural(activeList.items.length, 'title')}</Text><Pressable accessibilityRole="button" accessibilityLabel={`Delete list ${activeList.name}`} onPress={() => confirmDestructive('Delete list', `“${activeList.name}” will be removed. The titles stay in your library and favorites.`, () => { void c.patchActive(profile => ({ lists: deleteList(profile.lists || [], activeList.id) })).then(() => set({ list: undefined })); })} style={s.textAction}><Text style={[u.link, { color: colors.danger }]}>Delete list</Text></Pressable></View>}
    {!c.connected ? <Empty icon={favorites ? 'heart-outline' : 'tv-outline'} title={favorites ? 'Keep the good ones close' : 'Your library starts here'} message="Add a provider or explore the demo to start watching."><Button title="Connect my provider" onPress={() => c.addProfile()} /><Button title="Explore demo" variant="secondary" onPress={c.startDemo} /></Empty> : <>
      {view === 'watch' && <View style={s.segment}>{sections.map(item => <Pressable key={item.id} accessibilityRole="tab" accessibilityState={{ selected: section === item.id }} haptic={section === item.id ? undefined : 'selection'} onPress={() => set({ search: '', category: 'All', section: item.id })} style={[s.segmentItem, section === item.id && { backgroundColor: colors.panel }]}><Text style={{ color: colors.text, fontWeight: section === item.id ? '600' : '500', fontSize: 14 }}>{item.title}</Text></Pressable>)}</View>}
      {!nativeSearch&&<View style={s.search}>
        <Icon name="search-outline" size={19} color={colors.secondary} />
        <TextInput value={state.search} onChangeText={setSearch} returnKeyType="search" onSubmitEditing={() => Keyboard.dismiss()} autoCapitalize="none" autoFocus={view === 'search' && Platform.OS !== 'web' && !state.search} placeholder={favorites ? 'Search your favorites' : 'Search your library'} accessibilityLabel="Search library" placeholderTextColor={colors.secondary} style={{ flex: 1, paddingVertical: 8, color: colors.text, fontSize: Platform.OS==='web'?16*fontScale:16, minHeight: 48 }} autoCorrect={false} />
        {!!state.search && <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setSearch('')} style={s.iconAction}><Icon name="close-circle" size={19} color={colors.secondary} /></Pressable>}
        <Pressable accessibilityRole="button" accessibilityLabel="Library options" onPress={() => c.open({ type: 'organize', view })} style={s.iconAction}><Icon name="options-outline" size={20} color={colors.secondary} /></Pressable>
      </View>}
      {searching && <SearchScopeControl value={state.scope} onChange={scope => set({ scope })} includeHidden={state.hidden} onHidden={() => set({ hidden: !state.hidden })} favorites={favorites} />}
      {!searching && <FlatList horizontal style={{ flexGrow: 0, flexShrink: 0 }} data={groups} ListHeaderComponent={section==='live'&&!favorites?<Pressable accessibilityRole="button" accessibilityLabel="Favorite categories" onPress={()=>c.open({type:'favorite-categories'})} style={s.iconAction}><Icon name="heart-outline" size={20} color={colors.link}/></Pressable>:undefined} keyExtractor={group => group} showsHorizontalScrollIndicator={false} contentContainerStyle={s.categories} initialNumToRender={8} windowSize={5} scrollsToTop={false}
        renderItem={({ item: group }) => <Pressable accessibilityRole="button" accessibilityState={{ selected: state.category === group }} accessibilityLabel={`${group}${section==='live'&&c.favoriteGroups.includes(group)?', favorite category':''}`} onLongPress={section==='live'&&group!=='All'?()=>{void c.toggleCategoryFavorite(group).catch(()=>c.setMessage({text:'Couldn’t save this category.',tone:'error'}))}:undefined} onPress={() => set({ category: group, scope: 'category' })} style={[s.category, state.category === group && { backgroundColor: colors.selected }]}>{section==='live'&&c.favoriteGroups.includes(group)&&<Icon name="heart" size={14} color={colors.link}/>}<Text numberOfLines={2} style={{ color: state.category === group ? colors.selectedText : colors.text, fontSize: 13, fontWeight: '600' }}>{group}</Text></Pressable>} />}
      {searching && <Text accessibilityLiveRegion="polite" style={[u.small, { paddingHorizontal: 16, paddingVertical: 8 }]}>{filtered.length} {filtered.length === 1 ? 'result' : 'results'} · {favorites ? 'Your favorites' : `${allMediaSearch ? 'All media' : sections.find(item => item.id === section)?.title}${state.scope === 'category' && state.category !== 'All' ? ` · ${state.category}` : ''}${includeHidden ? ' · Including hidden' : ''}`}</Text>}
      {showFreshness && <View style={[u.between, { paddingHorizontal: 16, paddingBottom: 8, gap: 8 }]}>
        <Text accessibilityLiveRegion="polite" numberOfLines={2} style={[u.small, { flex: 1 }]}>{refreshLabel}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Refresh library" disabled={c.refreshing} onPress={c.refreshLibrary} style={[u.row, s.textAction, { gap: 8 }]}>{c.refreshing ? <ActivityIndicator size="small" color={colors.link} /> : <Text style={u.link}>Refresh</Text>}</Pressable>
      </View>}
      {c.loading ? <LibrarySkeleton columns={posterLayout ? numColumns : 1}/> : c.libraryError ? <Empty icon="cloud-offline-outline" title="A little trouble connecting" message={c.libraryError}><Button title="Try again" onPress={c.refreshLibrary} /></Empty> : <RetainedList listRef={list} memory={c.scrollMemory} memoryKey={`${c.demo ? 'demo' : c.active?.id}:${view}:${filterKey}`} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
        refreshControl={<RefreshControl refreshing={c.refreshing} onRefresh={c.refreshLibrary} enabled={!c.demo&&!c.loading} tintColor={colors.link} colors={[colors.link]}/>} key={`${view}:${posterLayout}:${numColumns}`} numColumns={posterLayout ? numColumns : 1} columnWrapperStyle={posterLayout ? { gap: 16 } : undefined} data={idleSearch ? [] : filtered} keyExtractor={item => item.id}
        initialNumToRender={posterLayout ? 8 : 12} maxToRenderPerBatch={posterLayout ? 6 : 10} updateCellsBatchingPeriod={30} windowSize={11} removeClippedSubviews={Platform.OS === 'android'}
        contentContainerStyle={[{ paddingHorizontal: 16, paddingBottom: 112 }, (idleSearch || !filtered.length) && { flex: 1 }]}
        ListHeaderComponent={filtered.length && !searching && !idleSearch ? <Text style={[u.small, { paddingBottom: 8 }]}>{plural(filtered.length,section==='live'&&!favorites&&!allMediaSearch?'channel':'title')}</Text> : undefined}
        ListEmptyComponent={idleSearch ? <Empty icon="search-outline" title="Search everything you’ve added" message="Type a channel, movie or series name. Pick a category above to narrow it down." /> : <Empty icon={favorites ? 'heart-outline' : 'search-outline'} title={deferred.trim() ? 'No matching titles' : favorites ? 'Your favorites belong here' : 'Nothing here just yet'} message={deferred.trim() ? 'Try another name, or reset your search to see the library again.' : favorites ? 'Tap the heart beside a channel, movie, or series. We’ll keep it here for this profile.' : section === 'series' && (c.demo || c.provider?.kind === 'm3u') ? 'Use an Xtream Codes profile for a structured series and episode library.' : 'Try another search or category, or check the library supplied by your provider.'}>{deferred.trim() ? <Button title="Reset search" variant="secondary" onPress={() => set({ search: '', category: 'All' })} /> : favorites ? <Button title="Browse your library" onPress={() => c.browse('live')} /> : null}</Empty>}
        ListFooterComponent={listItems && listItems.unavailable.length > 0 && !c.loading && !c.refreshing ? <View style={{ gap: 8, paddingTop: 16 }}><Text style={u.small}>{plural(listItems.unavailable.length, 'saved title')} {listItems.unavailable.length === 1 ? 'isn’t' : 'aren’t'} in this playlist right now. {listItems.unavailable.length === 1 ? 'It stays' : 'They stay'} in the list and come back if your provider offers {listItems.unavailable.length === 1 ? 'it' : 'them'} again.</Text>{activeList && <Button title="Remove unavailable titles" variant="secondary" onPress={() => { void c.patchActive(profile => ({ lists: (profile.lists || []).map(list => list.id === activeList.id ? { ...list, items: list.items.filter(id => !listItems.unavailable.includes(id)) } : list) })); }} />}</View> : undefined}
        renderItem={renderItem} extraData={favoriteSet} />}
    </>}
  </View>;
}
