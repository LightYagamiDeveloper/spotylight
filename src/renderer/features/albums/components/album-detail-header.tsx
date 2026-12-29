import { useQuery, useQueryClient } from '@tanstack/react-query';
import { forwardRef, Fragment, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';

import styles from './album-detail-header.module.css';

import { queryKeys } from '/@/renderer/api/query-keys';
import { albumQueries } from '/@/renderer/features/albums/api/album-api';
import { JoinedArtists } from '/@/renderer/features/albums/components/joined-artists';
import { ContextMenuController } from '/@/renderer/features/context-menu/context-menu-controller';
import { usePlayer } from '/@/renderer/features/player/context/player-context';
import {
    LibraryHeader,
    LibraryHeaderMenu,
} from '/@/renderer/features/shared/components/library-header';
import { useSetFavorite } from '/@/renderer/features/shared/hooks/use-set-favorite';
import { useSetRating } from '/@/renderer/features/shared/hooks/use-set-rating';
import { songsQueries } from '/@/renderer/features/songs/api/songs-api';
import { AppRoute } from '/@/renderer/router/routes';
import { useCurrentServer, useShowFavorites, useShowRatings } from '/@/renderer/store';
import { useArtistRadioCount, usePlayButtonBehavior } from '/@/renderer/store/settings.store';
import { formatDurationString, formatPartialIsoDateUTC, formatSizeString } from '/@/renderer/utils';
import { normalizeReleaseTypes } from '/@/renderer/utils/normalize-release-types';
import { Group } from '/@/shared/components/group/group';
import { Separator } from '/@/shared/components/separator/separator';
import { Stack } from '/@/shared/components/stack/stack';
import { Text } from '/@/shared/components/text/text';
import { LibraryItem, ServerType } from '/@/shared/types/domain-types';
import { Play } from '/@/shared/types/types';

export const AlbumDetailHeader = forwardRef<HTMLDivElement>((_props, ref) => {
    const { albumId } = useParams() as { albumId: string };
    const { t } = useTranslation();
    const server = useCurrentServer();
    const showRatings = useShowRatings();
    const showFavorites = useShowFavorites();
    const queryClient = useQueryClient();
    const albumRadioCount = useArtistRadioCount();
    const detailQuery = useQuery(
        albumQueries.detail({ query: { id: albumId }, serverId: server?.id }),
    );

    const showRating =
        showRatings &&
        // @ts-expect-error ts-migration
        ((detailQuery?.data as any)?._serverType === ServerType.NAVIDROME ||
            // @ts-expect-error ts-migration
            (detailQuery?.data as any)?._serverType === ServerType.SUBSONIC);

    const { addToQueueByData, addToQueueByFetch } = usePlayer();
    const playButtonBehavior = usePlayButtonBehavior();

    const setRating = useSetRating();
    const setFavorite = useSetFavorite();

    const handleFavorite = showFavorites
        ? () => {
              if (!(detailQuery?.data as any)) return;
              setFavorite(
                  // @ts-expect-error ts-migration
                  detailQuery.data._serverId,
                  // @ts-expect-error ts-migration
                  [detailQuery.data.id],
                  LibraryItem.ALBUM,
                  // @ts-expect-error ts-migration
                  !detailQuery.data.userFavorite,
              );
          }
        : undefined;

    const handleUpdateRating = showRating
        ? (rating: number) => {
              if (!(detailQuery?.data as any)) return;

              // @ts-expect-error ts-migration
              if (detailQuery.data.userRating === rating) {
                  setRating(
                      // @ts-expect-error ts-migration
                      detailQuery.data._serverId,
                      // @ts-expect-error ts-migration
                      [detailQuery.data.id],
                      LibraryItem.ALBUM,
                      0,
                  );
                  return;
              }

              setRating(
                  // @ts-expect-error ts-migration
                  detailQuery.data._serverId,
                  // @ts-expect-error ts-migration
                  [detailQuery.data.id],
                  LibraryItem.ALBUM,
                  rating,
              );
          }
        : undefined;

    const handlePlay = (type?: Play) => {
        if (!server?.id || !albumId) return;
        addToQueueByFetch(server.id, [albumId], LibraryItem.ALBUM, type || playButtonBehavior);
    };

    const handleMoreOptions = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!(detailQuery?.data as any)) return;
        ContextMenuController.call({
            // @ts-expect-error ts-migration
            cmd: { items: [detailQuery.data], type: LibraryItem.ALBUM },
            event: e,
        });
    };

    const handleAlbumRadio = async () => {
        if (!server?.id || !albumId) return;

        try {
            const albumRadioSongs = await queryClient.fetchQuery({
                ...songsQueries.albumRadio({
                    query: {
                        albumId: albumId,
                        count: albumRadioCount,
                    },
                    serverId: server.id,
                }),
                queryKey: queryKeys.player.fetch({ albumId: albumId }),
            });
            // @ts-expect-error ts-migration
            if (albumRadioSongs && albumRadioSongs.length > 0) {
                // @ts-expect-error ts-migration
                addToQueueByData(albumRadioSongs, Play.NOW);
            }
        } catch (error) {
            console.error('Failed to load album radio:', error);
        }
    };

    // @ts-expect-error ts-migration
    const releaseYear = (detailQuery?.data as any)?.releaseYear;
    // @ts-expect-error ts-migration
    const releaseDate = (detailQuery?.data as any)?.releaseDate;

    const metadataItems = useMemo(() => {
        const items: Array<{ id: string; value: React.ReactNode | string | undefined }> = [];

        const album = (detailQuery?.data as any);

        if (!album) return [];

        const originalDifferentFromRelease =
            // @ts-expect-error ts-migration
            album.originalDate && album.originalDate !== album.releaseDate;

        const originalYearDifferentFromRelease =
            // @ts-expect-error ts-migration
            album.originalYear &&
            // @ts-expect-error ts-migration
            album.releaseYear != null &&
            // @ts-expect-error ts-migration
            album.originalYear !== album.releaseYear;

        // @ts-expect-error ts-migration
        const playCount = album?.playCount;

        // @ts-expect-error ts-migration
        const trackYearRangeDifferent = album.trackYearRange?.max !== album.trackYearRange?.min;

        // @ts-expect-error ts-migration
        if (album.trackYearRange && trackYearRangeDifferent) {
            items.push({
                id: 'trackYearRange',
                // @ts-expect-error ts-migration
                value: `${album.trackYearRange.min}-${album.trackYearRange.max}`,
            });
        }

        // @ts-expect-error ts-migration
        if (album.originalDate && originalDifferentFromRelease) {
            items.push({
                id: 'originalDate',
                // @ts-expect-error ts-migration
                value: `${formatPartialIsoDateUTC(album.originalDate)}`,
            });
        // @ts-expect-error ts-migration
        } else if (album.originalYear && originalYearDifferentFromRelease) {
            items.push({
                id: 'originalYear',
                // @ts-expect-error ts-migration
                value: `${album.originalYear}`,
            });
        }

        const prefixNecessary = items.length > 0;
        const releasePrefix = prefixNecessary ? `${t('page.albumDetail.released')} ` : '';
        const releaseYearPrefix = prefixNecessary ? `${t('page.albumDetail.released')} ` : '';
        if (releaseDate) {
            items.push({
                id: 'releaseDate',
                value: `${releasePrefix}${formatPartialIsoDateUTC(releaseDate)}`,
            });
        } else if (releaseYear != null && releaseYear > 0) {
            items.push({
                id: 'releaseYear',
                value: `${releaseYearPrefix}${releaseYear}`,
            });
        }

        items.push(
            ...[
                {
                    id: 'songCount',
                    // @ts-expect-error ts-migration
                    value: t('entity.trackWithCount', { count: (detailQuery?.data as any)?.songCount || 0 }),
                },
                {
                    id: 'duration',
                    // @ts-expect-error ts-migration
                    value: formatDurationString((detailQuery?.data as any)?.duration || 0),
                },
                {
                    id: 'explicitStatus',
                    // @ts-expect-error ts-migration
                    value: (detailQuery?.data as any)?.explicitStatus,
                },
                {
                    id: 'size',
                    // @ts-expect-error ts-migration
                    value: (detailQuery?.data as any)?.size
                        // @ts-expect-error ts-migration
                        ? formatSizeString((detailQuery?.data as any)?.size)
                        : undefined,
                },
                {
                    id: 'playCount',
                    value: playCount ? t('entity.play', { count: playCount }) : undefined,
                },
            ],
        );

        return items.filter((item) => !!item.value);
    }, [(detailQuery?.data as any), releaseDate, releaseYear, t]);

    const headerItem = useMemo(() => {
        const album = (detailQuery?.data as any);

        if (!album) return null;

        // @ts-expect-error ts-migration
        const releaseTypes = album.releaseType
            // @ts-expect-error ts-migration
            ? normalizeReleaseTypes([album.releaseType], t)
            : null;

        const releaseTypeText = releaseTypes?.length ? releaseTypes[0] : null;

        if (releaseTypeText) {
            return (
                <Group gap="sm">
                    <Text
                        component={Link}
                        fw={600}
                        isLink
                        size="md"
                        to={AppRoute.LIBRARY_ALBUMS}
                        tt="uppercase"
                    >
                        {releaseTypeText}
                    </Text>
                    // @ts-expect-error ts-migration
                    {album.version && (
                        <>
                            <Text fw={600} isMuted>
                                <Separator />
                            </Text>
                            // @ts-expect-error ts-migration
                            <Text>{album.version}</Text>
                        </>
                    )}
                </Group>
            );
        }

        return null;
    }, [(detailQuery?.data as any), t]);

    return (
        <Stack ref={ref}>
            <LibraryHeader
                item={{
                    children: headerItem,
                    // @ts-expect-error ts-migration
                    dominantColor: (detailQuery?.data as any)?.dominantColor,
                    // @ts-expect-error ts-migration
                    explicitStatus: (detailQuery?.data as any)?.explicitStatus ?? null,
                    // @ts-expect-error ts-migration
                    imageId: (detailQuery?.data as any)?.imageId,
                    // @ts-expect-error ts-migration
                    imageUrl: (detailQuery?.data as any)?.imageUrl,
                    route: AppRoute.LIBRARY_ALBUMS,
                    type: LibraryItem.ALBUM,
                }}
                // @ts-expect-error ts-migration
                title={(detailQuery?.data as any)?.name || ''}
            >
                <Stack gap="md" w="100%">
                    <Group className={styles.metadataGroup} gap="xs">
                        {metadataItems.map((item, index) => (
                            <Fragment key={item.id}>
                                {index === 0 && <Text isNoSelect>♫ </Text>}
                                {index > 0 && (
                                    <Text isMuted isNoSelect>
                                        <Separator />
                                    </Text>
                                )}
                                <Text fw={400}>{item.value}</Text>
                            </Fragment>
                        ))}
                    </Group>
                    <Group className={styles.metadataGroup}>
                        <JoinedArtists
                            // @ts-expect-error ts-migration
                            artistName={(detailQuery?.data as any)?.albumArtistName || ''}
                            // @ts-expect-error ts-migration
                            artists={(detailQuery?.data as any)?.albumArtists || []}
                        />
                    </Group>
                    <LibraryHeaderMenu
                        // @ts-expect-error ts-migration
                        favorite={(detailQuery?.data as any)?.userFavorite}
                        onAlbumRadio={handleAlbumRadio}
                        onFavorite={handleFavorite}
                        onMore={handleMoreOptions}
                        onPlay={(type) => {
                            handlePlay(type);
                        }}
                        onRating={handleUpdateRating}
                        onShuffle={() => {
                            handlePlay(Play.SHUFFLE);
                        }}
                        // @ts-expect-error ts-migration
                        rating={(detailQuery?.data as any)?.userRating || 0}
                    />
                </Stack>
            </LibraryHeader>
        </Stack>
    );
});
