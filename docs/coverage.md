# What's covered

Every operation in Plex's description of the media server's API ([`openapi/plex-media-server.json`](./openapi/plex-media-server.json), version 1.2.5), and what plexkit has for it. `coverage.spec.ts` compares the two, so an operation that Plex adds fails the tests until someone decides on it.

- **covered before**: 6 operations.
- **added**: 263 operations.
- **left out**: on purpose, 4 operations.

What plexkit has for plex.tv isn't in here, as Plex has no such description of that.

## General

| Request                           | Plex calls it               | Status         | Here                                                                             |
| --------------------------------- | --------------------------- | -------------- | -------------------------------------------------------------------------------- |
| `GET /`                           | `getSlash`                  | covered before | `getServerInfo`                                                                  |
| `GET /identity`                   | `getIdentity`               | covered before | `getIdentity`                                                                    |
| `GET /myplex/account`             | `myPlexGetAccount`          | added          | `getServerAccount`. `isAdmin` was there before.                                  |
| `DELETE /myplex/account`          | `myPlexDeleteAccount`       | added          | `unclaimServer`                                                                  |
| `POST /myplex/claim`              | `myPlexClaim`               | left out       | The claim token goes in the URL, where nothing in this library puts a secret.    |
| `GET /myplex/launch`              | `myPlexLaunch`              | left out       | A page for a browser to go to. All it does is redirect, which is never followed. |
| `POST /myplex/pin`                | `myPlexGetPin`              | added          | `createClaimPin`                                                                 |
| `GET /myplex/pinRedirect`         | `myPlexPinRedirect`         | left out       | A page for a browser to go to, like `GET /myplex/launch`.                        |
| `PUT /myplex/refreshFeatures`     | `myPlexRefreshFeatures`     | added          | `refreshServerFeatures`                                                          |
| `PUT /myplex/refreshReachability` | `myPlexRefreshReachability` | added          | `refreshReachability`                                                            |
| `GET /security/resources`         | `securityGetResources`      | added          | `getSourceConnections`                                                           |
| `POST /security/token`            | `securityPostToken`         | added          | `createTransientToken`                                                           |

## Events

| Request                            | Plex calls it         | Status   | Here                                                                                                         |
| ---------------------------------- | --------------------- | -------- | ------------------------------------------------------------------------------------------------------------ |
| `GET /:/eventsource/notifications` | `eventsourceGetSlash` | added    | `openEvents`. The param is `filters`, as in the text and examples of Plex's docs, and not `filter`.          |
| `GET /:/websocket/notifications`   | `websocketGetSlash`   | left out | A WebSocket can't send headers, so the token would have to go in the URL. `openEvents` gets the same events. |

## Preferences

| Request                | Plex calls it                  | Status | Here             |
| ---------------------- | ------------------------------ | ------ | ---------------- |
| `GET /:/prefs`         | `preferencesGetSlash`          | added  | `getPreferences` |
| `PUT /:/prefs`         | `preferencesPutSlash`          | added  | `setPreferences` |
| `GET /:/prefs/get`     | `preferencesGetGet`            | added  | `getPreference`  |
| `GET /:/settings`      | `preferenceSettingsGetSlash`   | added  | `getSettings`    |
| `PATCH /:/settings`    | `preferenceSettingsPatchSlash` | added  | `updateSettings` |
| `GET /:/settings/{id}` | `preferenceSettingsGetId`      | added  | `getSetting`     |

## Rate

| Request       | Plex calls it | Status | Here       |
| ------------- | ------------- | ------ | ---------- |
| `PUT /:/rate` | `putRate`     | added  | `rateItem` |

## Timeline

| Request             | Plex calls it       | Status | Here             |
| ------------------- | ------------------- | ------ | ---------------- |
| `PUT /:/scrobble`   | `putScrobble`       | added  | `markPlayed`     |
| `POST /:/timeline`  | `timelinePostSlash` | added  | `reportTimeline` |
| `PUT /:/unscrobble` | `putUnscrobble`     | added  | `markUnplayed`   |

## Activities

| Request                           | Plex calls it              | Status | Here             |
| --------------------------------- | -------------------------- | ------ | ---------------- |
| `GET /activities`                 | `activitiesGetSlash`       | added  | `getActivities`  |
| `DELETE /activities/{activityId}` | `activitiesDeleteActivity` | added  | `cancelActivity` |

## Butler

| Request                 | Plex calls it       | Status | Here               |
| ----------------------- | ------------------- | ------ | ------------------ |
| `GET /butler`           | `butlerGetSlash`    | added  | `getButlerTasks`   |
| `POST /butler`          | `butlerPostSlash`   | added  | `startButlerTasks` |
| `DELETE /butler`        | `butlerDeleteSlash` | added  | `stopButlerTasks`  |
| `POST /butler/{task}`   | `butlerPostTask`    | added  | `startButlerTask`  |
| `DELETE /butler/{task}` | `butlerDeleteTask`  | added  | `stopButlerTask`   |

## Download Queue

| Request                                                | Plex calls it                            | Status | Here                   |
| ------------------------------------------------------ | ---------------------------------------- | ------ | ---------------------- |
| `POST /downloadQueue`                                  | `downloadQueuePost`                      | added  | `createDownloadQueue`  |
| `GET /downloadQueue/{queueId}`                         | `downloadQueueGetQueue`                  | added  | `getDownloadQueue`     |
| `POST /downloadQueue/{queueId}/add`                    | `downloadQueuePostQueueAdd`              | added  | `addToDownloadQueue`   |
| `GET /downloadQueue/{queueId}/item/{itemId}/media`     | `downloadQueueGetQueueItemItemMedia`     | added  | `openDownload`         |
| `GET /downloadQueue/{queueId}/item/{itemId}/decision`  | `downloadQueueGetQueueItemItemDecision`  | added  | `getDownloadDecision`  |
| `GET /downloadQueue/{queueId}/items`                   | `downloadQueueGetQueueItems`             | added  | `getDownloadItems`     |
| `GET /downloadQueue/{queueId}/items/{itemId}`          | `downloadQueueGetQueueItemsItem`         | added  | `getDownloadItem`      |
| `DELETE /downloadQueue/{queueId}/items/{itemId}`       | `downloadQueueDeleteQueueItemsItem`      | added  | `removeDownloadItems`  |
| `POST /downloadQueue/{queueId}/items/{itemId}/restart` | `downloadQueuePostQueueItemsItemRestart` | added  | `restartDownloadItems` |

## Hubs

| Request                                                 | Plex calls it                               | Status | Here                  |
| ------------------------------------------------------- | ------------------------------------------- | ------ | --------------------- |
| `GET /hubs`                                             | `hubsGetSlash`                              | added  | `getHubs`             |
| `GET /hubs/items`                                       | `hubsGetItems`                              | added  | `getHubItems`         |
| `GET /hubs/continueWatching`                            | `hubsGetContinueWatching`                   | added  | `getContinueWatching` |
| `GET /hubs/popularInLibraries`                          | `hubsGetPopularInLibraries`                 | added  | `getPopularHubs`      |
| `GET /hubs/promoted`                                    | `hubsGetPromoted`                           | added  | `getPromotedHubs`     |
| `GET /hubs/metadata/{metadataId}`                       | `hubsGetMetadataMetadata`                   | added  | `getMetadataHubs`     |
| `GET /hubs/metadata/{metadataId}/related`               | `hubsGetMetadataMetadataRelated`            | added  | `getRelatedHubs`      |
| `GET /hubs/metadata/{metadataId}/postplay`              | `hubsGetMetadataMetadataPostplay`           | added  | `getPostplayHubs`     |
| `GET /hubs/sections/{sectionId}`                        | `hubsGetSection`                            | added  | `getSectionHubs`      |
| `GET /hubs/sections/{sectionId}/manage`                 | `hubsSectionsSectionManageGetSlash`         | added  | `getManagedHubs`      |
| `DELETE /hubs/sections/{sectionId}/manage`              | `hubsSectionsSectionManageDeleteSlash`      | added  | `resetManagedHubs`    |
| `POST /hubs/sections/{sectionId}/manage`                | `hubsSectionsSectionManagePostSlash`        | added  | `createManagedHub`    |
| `PUT /hubs/sections/{sectionId}/manage/move`            | `hubsSectionsSectionManagePutMove`          | added  | `moveManagedHub`      |
| `PUT /hubs/sections/{sectionId}/manage/{identifier}`    | `hubsSectionsSectionManagePutIdentifier`    | added  | `updateManagedHub`    |
| `DELETE /hubs/sections/{sectionId}/manage/{identifier}` | `hubsSectionsSectionManageDeleteIdentifier` | added  | `deleteManagedHub`    |

## Search

| Request                  | Plex calls it        | Status         | Here            |
| ------------------------ | -------------------- | -------------- | --------------- |
| `GET /hubs/search`       | `hubsGetSearch`      | covered before | `search`        |
| `GET /hubs/search/voice` | `hubsSearchGetVoice` | added          | `searchByVoice` |

## Library

| Request                                                          | Plex calls it                                 | Status         | Here                                             |
| ---------------------------------------------------------------- | --------------------------------------------- | -------------- | ------------------------------------------------ |
| `GET /library/all`                                               | `libraryGetAll`                               | added          | `getLibraryItems`                                |
| `DELETE /library/caches`                                         | `libraryDeleteCaches`                         | added          | `deleteLibraryCaches`                            |
| `PUT /library/clean/bundles`                                     | `libraryPutCleanBundles`                      | added          | `cleanBundles`                                   |
| `POST /library/file`                                             | `libraryPostFile`                             | added          | `ingestFile`                                     |
| `GET /library/matches`                                           | `libraryGetMatches`                           | added          | `findMatches`                                    |
| `GET /library/media/{mediaId}/chapterImages/{chapter}`           | `libraryGetMediaMediaChapterImagesChapter`    | added          | `openChapterImage`                               |
| `PUT /library/metadata/{ids}`                                    | `libraryMetadataPutSlash`                     | added          | `updateMetadata`                                 |
| `DELETE /library/metadata/{ids}`                                 | `libraryMetadataDeleteSlash`                  | added          | `deleteMetadata`                                 |
| `PUT /library/metadata/{ids}/addetect`                           | `libraryMetadataPutAddetect`                  | added          | `detectAds`                                      |
| `GET /library/metadata/{ids}/allLeaves`                          | `libraryMetadataGetAllLeaves`                 | added          | `getLeaves`                                      |
| `PUT /library/metadata/{ids}/analyze`                            | `libraryMetadataPutAnalyze`                   | added          | `analyzeMetadata`                                |
| `PUT /library/metadata/{ids}/chapterThumbs`                      | `libraryMetadataPutChapterThumbs`             | added          | `generateChapterImages`                          |
| `PUT /library/metadata/{ids}/credits`                            | `libraryMetadataPutCredits`                   | added          | `detectCredits`                                  |
| `GET /library/metadata/{ids}/extras`                             | `libraryMetadataGetExtras`                    | added          | `getExtras`                                      |
| `POST /library/metadata/{ids}/extras`                            | `libraryMetadataPostExtras`                   | added          | `addExtra`                                       |
| `GET /library/metadata/{ids}/file`                               | `libraryMetadataGetFile`                      | added          | `openBundleFile`                                 |
| `PUT /library/metadata/{ids}/index`                              | `libraryMetadataPutIndex`                     | added          | `generatePreviews`                               |
| `PUT /library/metadata/{ids}/intro`                              | `libraryMetadataPutIntro`                     | added          | `detectIntros`                                   |
| `POST /library/metadata/{ids}/marker`                            | `libraryMetadataPostMarker`                   | added          | `createMarker`                                   |
| `DELETE /library/metadata/{ids}/marker/{marker}`                 | `libraryMetadataDeleteMarkerMarker`           | added          | `deleteMarker`                                   |
| `PUT /library/metadata/{ids}/marker/{marker}`                    | `libraryMetadataPutMarkerMarker`              | added          | `updateMarker`                                   |
| `PUT /library/metadata/{ids}/match`                              | `libraryMetadataPutMatch`                     | added          | `matchMetadata`                                  |
| `PUT /library/metadata/{ids}/matches`                            | `libraryMetadataGetMatches`                   | added          | `getMetadataMatches`                             |
| `DELETE /library/metadata/{ids}/media/{mediaItem}`               | `libraryMetadataDeleteMediaMediaItem`         | added          | `deleteMedia`                                    |
| `PUT /library/metadata/{ids}/merge`                              | `libraryMetadataPutMerge`                     | added          | `mergeMetadata`                                  |
| `GET /library/metadata/{ids}/nearest`                            | `libraryMetadataGetNearest`                   | added          | `getNearestTracks`                               |
| `PUT /library/metadata/{ids}/prefs`                              | `libraryMetadataPutPrefs`                     | added          | `setMetadataPreferences`                         |
| `PUT /library/metadata/{ids}/refresh`                            | `libraryMetadataPutRefresh`                   | added          | `refreshMetadata`                                |
| `GET /library/metadata/{ids}/related`                            | `libraryMetadataGetRelated`                   | added          | `getRelatedItems`                                |
| `GET /library/metadata/{ids}/similar`                            | `libraryMetadataGetSimilar`                   | added          | `getSimilarItems`                                |
| `PUT /library/metadata/{ids}/split`                              | `libraryMetadataPutSplit`                     | added          | `splitMetadata`                                  |
| `GET /library/metadata/{ids}/subtitles`                          | `libraryMetadataPostSubtitles`                | added          | `addSubtitles`. Sends a `POST`. See its comment. |
| `GET /library/metadata/{ids}/tree`                               | `libraryMetadataGetTree`                      | added          | `getMetadataTree`                                |
| `PUT /library/metadata/{ids}/unmatch`                            | `libraryMetadataPutUnmatch`                   | added          | `unmatchMetadata`                                |
| `GET /library/metadata/{ids}/users/top`                          | `libraryMetadataGetUsersTop`                  | added          | `getTopUsers`                                    |
| `PUT /library/metadata/{ids}/voiceActivity`                      | `libraryMetadataPutVoiceActivity`             | added          | `detectVoiceActivity`                            |
| `PUT /library/metadata/{ids}/analyzeLoudness`                    | `libraryMetadataPutAnalyzeLoudness`           | added          | `analyzeLoudness`                                |
| `POST /library/metadata/{ids}/{element}`                         | `libraryMetadataPostElement`                  | added          | `uploadArtwork`                                  |
| `PUT /library/metadata/{ids}/{element}`                          | `libraryMetadataPutElement`                   | added          | `setArtwork`                                     |
| `DELETE /library/metadata/{ids}/{element}`                       | `libraryMetadataDeleteElement`                | added          | `deleteArtwork`                                  |
| `GET /library/metadata/{ids}/{element}/{timestamp}`              | `libraryMetadataGetElement`                   | added          | `openArtwork`                                    |
| `GET /library/metadata/augmentations/{augmentationId}`           | `libraryGetMetadataAugmentationsAugmentation` | added          | `waitForAugmentation`                            |
| `PUT /library/optimize`                                          | `libraryPutOptimize`                          | added          | `optimizeDatabase`                               |
| `PUT /library/parts/{partId}`                                    | `libraryPutPartsPart`                         | added          | `selectStreams`                                  |
| `GET /library/parts/{partId}/indexes/{index}`                    | `libraryGetPartsPartIndexesIndex`             | added          | `openPreviewIndex`                               |
| `GET /library/parts/{partId}/indexes/{index}/{offset}`           | `libraryGetPartsPartIndexesIndexOffset`       | added          | `openPreviewImage`                               |
| `GET /library/parts/{partId}/{changestamp}/{filename}`           | `libraryGetPartsPartChangestampFilename`      | covered before | `openPart`                                       |
| `GET /library/people/{personId}`                                 | `libraryGetPeoplePerson`                      | added          | `getPerson`                                      |
| `GET /library/people/{personId}/media`                           | `libraryGetPeoplePersonMedia`                 | added          | `getPersonItems`                                 |
| `GET /library/randomArtwork`                                     | `libraryGetRandomArtwork`                     | added          | `getRandomArtworks`                              |
| `GET /library/sections/all`                                      | `libraryGetSections`                          | covered before | `getSections`                                    |
| `POST /library/sections/all`                                     | `libraryPostSection`                          | added          | `createSection`                                  |
| `DELETE /library/sections/all/refresh`                           | `libraryDeleteSectionsAllRefresh`             | added          | `stopRefreshingSections`                         |
| `GET /library/sections/prefs`                                    | `libraryGetSectionsPrefs`                     | added          | `getNewSectionPreferences`                       |
| `POST /library/sections/refresh`                                 | `libraryPostSectionsRefresh`                  | added          | `refreshSections`                                |
| `GET /library/sections/{sectionId}`                              | `librarySectionGetSection`                    | added          | `getSection`                                     |
| `DELETE /library/sections/{sectionId}`                           | `libraryDeleteSection`                        | added          | `deleteSection`                                  |
| `PUT /library/sections/{sectionId}`                              | `librarySectionPutSection`                    | added          | `updateSection`                                  |
| `PUT /library/sections/{sectionId}/all`                          | `librarySectionPutAll`                        | added          | `updateSectionItems`                             |
| `PUT /library/sections/{sectionId}/analyze`                      | `librarySectionPutAnalyze`                    | added          | `analyzeSection`                                 |
| `GET /library/sections/{sectionId}/autocomplete`                 | `librarySectionGetAutocomplete`               | added          | `autocomplete`                                   |
| `GET /library/sections/{sectionId}/collections`                  | `librarySectionGetCollections`                | added          | `getCollections`                                 |
| `DELETE /library/sections/{sectionId}/collection/{collectionId}` | `librarySectionDeleteCollectionCollection`    | added          | `deleteCollection`                               |
| `GET /library/sections/{sectionId}/common`                       | `librarySectionGetCommon`                     | added          | `getCommonFields`                                |
| `GET /library/sections/{sectionId}/composite/{updatedAt}`        | `librarySectionGetComposite`                  | added          | `openSectionImage`                               |
| `PUT /library/sections/{sectionId}/emptyTrash`                   | `librarySectionPutEmptyTrash`                 | added          | `emptySectionTrash`                              |
| `GET /library/sections/{sectionId}/audioLayout`                  | `librarySectionGetAudioLayouts`               | added          | `getAudioLayouts`                                |
| `GET /library/sections/{sectionId}/videoCodec`                   | `librarySectionGetVideoCodecs`                | added          | `getVideoCodecs`                                 |
| `GET /library/sections/{sectionId}/audioCodec`                   | `librarySectionGetAudioCodecs`                | added          | `getAudioCodecs`                                 |
| `GET /library/sections/{sectionId}/subtitleCodec`                | `librarySectionGetSubtitleCodecs`             | added          | `getSubtitleCodecs`                              |
| `GET /library/sections/{sectionId}/audioLanguage`                | `librarySectionGetAudioLanguages`             | added          | `getAudioLanguages`                              |
| `GET /library/sections/{sectionId}/subtitleLanguage`             | `librarySectionGetSubtitleLanguages`          | added          | `getSubtitleLanguages`                           |
| `GET /library/sections/{sectionId}/filters`                      | `librarySectionGetFilters`                    | added          | `getSectionFilters`                              |
| `GET /library/sections/{sectionId}/firstCharacters`              | `librarySectionGetFirstCharaters`             | added          | `getFirstCharacters`                             |
| `DELETE /library/sections/{sectionId}/indexes`                   | `librarySectionDeleteIndexes`                 | added          | `deleteSectionPreviews`                          |
| `DELETE /library/sections/{sectionId}/intros`                    | `librarySectionDeleteIntros`                  | added          | `deleteSectionIntros`                            |
| `GET /library/sections/{sectionId}/prefs`                        | `librarySectionGetPrefs`                      | added          | `getSectionPreferences`                          |
| `PUT /library/sections/{sectionId}/prefs`                        | `librarySectionPutPrefs`                      | added          | `setSectionPreferences`                          |
| `POST /library/sections/{sectionId}/refresh`                     | `librarySectionPostRefresh`                   | added          | `refreshSection`                                 |
| `DELETE /library/sections/{sectionId}/refresh`                   | `librarySectionDeleteRefresh`                 | added          | `stopRefreshingSection`                          |
| `GET /library/sections/{sectionId}/sorts`                        | `librarySectionGetSorts`                      | added          | `getSectionSorts`                                |
| `GET /library/streams/{streamId}.{ext}`                          | `libraryGetStreamsStream`                     | covered before | `openStream`                                     |
| `PUT /library/streams/{streamId}.{ext}`                          | `libraryPutStreamsStream`                     | added          | `setStreamOffset`                                |
| `DELETE /library/streams/{streamId}.{ext}`                       | `libraryDeleteStreamsStream`                  | added          | `deleteStream`                                   |
| `GET /library/streams/{streamId}/loudness`                       | `libraryGetStreamsStreamLoudness`             | added          | `getLoudness`                                    |
| `GET /library/streams/{streamId}/levels`                         | `libraryGetStreamsStreamLevels`               | added          | `getLevels`                                      |
| `GET /library/tags`                                              | `libraryGetTags`                              | added          | `getTags`                                        |

## Collections

| Request                     | Plex calls it                | Status | Here               |
| --------------------------- | ---------------------------- | ------ | ------------------ |
| `POST /library/collections` | `libraryCollectionPostSlash` | added  | `createCollection` |

## Content

| Request                                                         | Plex calls it                             | Status | Here                                                                            |
| --------------------------------------------------------------- | ----------------------------------------- | ------ | ------------------------------------------------------------------------------- |
| `GET /library/collections/{collectionId}/composite/{updatedAt}` | `libraryCollectionCollectionGetComposite` | added  | `openCollectionImage`                                                           |
| `GET /library/collections/{collectionId}/items`                 | `libraryCollectionCollectionGetItems`     | added  | `getCollectionItems`                                                            |
| `GET /library/metadata/{ids}`                                   | `libraryMetadataGetSlash`                 | added  | `getMetadata`. `getTrack` was there before.                                     |
| `GET /library/sections/{sectionId}/all`                         | `librarySectionGetAll`                    | added  | `getSectionItems`. `getTracks`, `getAlbums` and `getArtists` were there before. |
| `GET /library/sections/{sectionId}/allLeaves`                   | `librarySectionGetAllLeaves`              | added  | `getSectionLeaves`                                                              |
| `GET /library/sections/{sectionId}/arts`                        | `librarySectionGetArts`                   | added  | `getSectionArtworks`                                                            |
| `GET /library/sections/{sectionId}/albums`                      | `librarySectionGetAlbums`                 | added  | `getSectionAlbums`                                                              |
| `GET /library/sections/{sectionId}/categories`                  | `librarySectionGetCategories`             | added  | `getSectionCategories`                                                          |
| `GET /library/sections/{sectionId}/cluster`                     | `librarySectionGetCluster`                | added  | `getSectionClusters`                                                            |
| `GET /library/sections/{sectionId}/computePath`                 | `librarySectionGetComputePath`            | added  | `getTrackPath`                                                                  |
| `GET /library/sections/{sectionId}/location`                    | `librarySectionGetLocations`              | added  | `getSectionFolders`                                                             |
| `GET /library/sections/{sectionId}/nearest`                     | `librarySectionGetNearest`                | added  | `getTracksLike`                                                                 |
| `GET /library/sections/{sectionId}/moment`                      | `librarySectionGetMoment`                 | added  | `getSectionMoments`                                                             |

## Library Collections

| Request                                                       | Plex calls it                                 | Status | Here                                                     |
| ------------------------------------------------------------- | --------------------------------------------- | ------ | -------------------------------------------------------- |
| `PUT /library/collections/{collectionId}/items`               | `libraryCollectionCollectionPutItems`         | added  | `addToCollection`                                        |
| `PUT /library/collections/{collectionId}/items/{itemId}`      | `libraryCollectionCollectionPutItemsItem`     | added  | `removeFromCollection`. python-plexapi sends a `DELETE`. |
| `PUT /library/collections/{collectionId}/items/{itemId}/move` | `libraryCollectionCollectionPutItemsItemMove` | added  | `moveCollectionItem`                                     |

## DVRs

| Request                                             | Plex calls it                      | Status | Here                 |
| --------------------------------------------------- | ---------------------------------- | ------ | -------------------- |
| `GET /livetv/dvrs`                                  | `livetvDvrGetSlash`                | added  | `getDvrs`            |
| `POST /livetv/dvrs`                                 | `livetvDvrPostSlash`               | added  | `createDvr`          |
| `GET /livetv/dvrs/{dvrId}`                          | `livetvDvrGetDVR`                  | added  | `getDvr`             |
| `DELETE /livetv/dvrs/{dvrId}`                       | `livetvDvrDeleteDVR`               | added  | `deleteDvr`          |
| `POST /livetv/dvrs/{dvrId}/channels/{channel}/tune` | `livetvDvrPostChannelsChannelTune` | added  | `tuneChannel`        |
| `PUT /livetv/dvrs/{dvrId}/devices/{deviceId}`       | `livetvDvrPutDvrDevice`            | added  | `addDvrTuner`        |
| `DELETE /livetv/dvrs/{dvrId}/devices/{deviceId}`    | `livetvDvrDeleteDvrDevice`         | added  | `removeDvrTuner`     |
| `PUT /livetv/dvrs/{dvrId}/lineups`                  | `livetvDvrPutLineup`               | added  | `addDvrLineup`       |
| `DELETE /livetv/dvrs/{dvrId}/lineups`               | `livetvDvrDeleteLineup`            | added  | `removeDvrLineup`    |
| `PUT /livetv/dvrs/{dvrId}/prefs`                    | `livetvDvrPutPrefs`                | added  | `setDvrPreferences`  |
| `POST /livetv/dvrs/{dvrId}/reloadGuide`             | `livetvDvrPostReloadGuide`         | added  | `reloadGuide`        |
| `DELETE /livetv/dvrs/{dvrId}/reloadGuide`           | `livetvDvrDeleteReloadGuide`       | added  | `stopReloadingGuide` |

## EPG

| Request                                                                   | Plex calls it                                      | Status | Here                   |
| ------------------------------------------------------------------------- | -------------------------------------------------- | ------ | ---------------------- |
| `GET /livetv/epg/channelmap`                                              | `livetvEpgGetChannelmap`                           | added  | `getBestChannelMap`    |
| `GET /livetv/epg/channels`                                                | `livetvEpgGetChannels`                             | added  | `getLineupChannels`    |
| `GET /livetv/epg/countries`                                               | `livetvEpgGetCountries`                            | added  | `getEpgCountries`      |
| `GET /livetv/epg/countries/{country}/{epgId}/lineups`                     | `livetvEpgGetCountriesCountryLineups`              | added  | `getCountryLineups`    |
| `GET /livetv/epg/countries/{country}/{epgId}/regions`                     | `livetvEpgGetCountriesCountryRegions`              | added  | `getEpgRegions`        |
| `GET /livetv/epg/countries/{country}/{epgId}/regions/{region}/lineups`    | `livetvEpgGetCountriesCountryRegionsRegionLineups` | added  | `getRegionLineups`     |
| `GET /livetv/epg/languages`                                               | `livetvEpgGetLanguages`                            | added  | `getEpgLanguages`      |
| `GET /livetv/epg/lineup`                                                  | `livetvEpgGetLineup`                               | added  | `findBestLineup`       |
| `GET /livetv/epg/lineupchannels`                                          | `livetvEpgGetLineupchannels`                       | added  | `getChannelsOfLineups` |
| `GET /tv.plex.providers.epg.{identifier}:{deviceId}/lineups/dvr/channels` | `mediaProviderEpgChannels`                         | added  | `getGuideChannels`     |
| `GET /tv.plex.providers.epg.{identifier}:{deviceId}/grid`                 | `mediaProviderEpgGrid`                             | added  | `getGuide`             |
| `GET /tv.plex.providers.epg.{identifier}:{deviceId}/watchnow`             | `mediaProviderEpgWatchnow`                         | added  | `getWatchNow`          |
| `GET /tv.plex.providers.epg.{identifier}:{deviceId}/watchnow/all`         | `mediaProviderEpgWatchnowAll`                      | added  | `getNowAiring`         |

## Live TV

| Request                                                     | Plex calls it                             | Status | Here               |
| ----------------------------------------------------------- | ----------------------------------------- | ------ | ------------------ |
| `GET /livetv/sessions`                                      | `livetvSessionsGetSlash`                  | added  | `getLiveSessions`  |
| `GET /livetv/sessions/{sessionId}`                          | `livetvSessionsGetSession`                | added  | `getLiveSession`   |
| `GET /livetv/sessions/{sessionId}/{consumerId}/index.m3u8`  | `livetvSessionsGetSessionConsumerIndex`   | added  | `openLivePlaylist` |
| `GET /livetv/sessions/{sessionId}/{consumerId}/{segmentId}` | `livetvSessionsGetSessionConsumerSegment` | added  | `openLiveSegment`  |

## Log

| Request               | Plex calls it       | Status | Here                   |
| --------------------- | ------------------- | ------ | ---------------------- |
| `PUT /log`            | `logPutSlash`       | added  | `writeLog`             |
| `POST /log`           | `logPostSlash`      | added  | `writeLogLines`        |
| `POST /log/networked` | `logPostPapertrail` | added  | `sendLogsToPapertrail` |

## Devices

| Request                                                  | Plex calls it                              | Status | Here                  |
| -------------------------------------------------------- | ------------------------------------------ | ------ | --------------------- |
| `GET /media/grabbers`                                    | `mediaGrabberGetSlash`                     | added  | `getGrabbers`         |
| `GET /media/grabbers/devices`                            | `mediaGrabberGetDevices`                   | added  | `getTuners`           |
| `POST /media/grabbers/devices`                           | `mediaGrabberPostDevices`                  | added  | `addTuner`            |
| `POST /media/grabbers/devices/discover`                  | `mediaGrabberPostDeviceDiscover`           | added  | `discoverTuners`      |
| `GET /media/grabbers/devices/{deviceId}`                 | `mediaGrabberDevicesDeviceGetSlash`        | added  | `getTuner`            |
| `DELETE /media/grabbers/devices/{deviceId}`              | `mediaGrabberDevicesDeviceDeleteSlash`     | added  | `deleteTuner`         |
| `PUT /media/grabbers/devices/{deviceId}`                 | `mediaGrabberDevicesDevicePutSlash`        | added  | `setTunerEnabled`     |
| `PUT /media/grabbers/devices/{deviceId}/channelmap`      | `mediaGrabberDevicesDevicePutChannelmap`   | added  | `setTunerChannels`    |
| `GET /media/grabbers/devices/{deviceId}/channels`        | `mediaGrabberDevicesDeviceGetChannels`     | added  | `getTunerChannels`    |
| `PUT /media/grabbers/devices/{deviceId}/prefs`           | `mediaGrabberDevicesDevicePutPrefs`        | added  | `setTunerPreferences` |
| `POST /media/grabbers/devices/{deviceId}/scan`           | `mediaGrabberDevicesDevicePostScan`        | added  | `scanTuner`           |
| `DELETE /media/grabbers/devices/{deviceId}/scan`         | `mediaGrabberDeleteDevicesDeviceScan`      | added  | `stopScanningTuner`   |
| `GET /media/grabbers/devices/{deviceId}/thumb/{version}` | `mediaGrabberDevicesDeviceGetThumbVersion` | added  | `openTunerImage`      |

## Subscriptions

| Request                                           | Plex calls it                           | Status | Here                      |
| ------------------------------------------------- | --------------------------------------- | ------ | ------------------------- |
| `DELETE /media/grabbers/operations/{operationId}` | `mediaGrabberDeleteOperationsOperation` | added  | `cancelRecording`         |
| `GET /media/subscriptions`                        | `mediaSubscriptionsGetSlash`            | added  | `getSubscriptions`        |
| `POST /media/subscriptions`                       | `mediaSubscriptionsPostSlash`           | added  | `createSubscription`      |
| `POST /media/subscriptions/process`               | `mediaSubscriptionsPostProcess`         | added  | `processSubscriptions`    |
| `GET /media/subscriptions/{subscriptionId}`       | `mediaSubscriptionsGetSubscription`     | added  | `getSubscription`         |
| `DELETE /media/subscriptions/{subscriptionId}`    | `mediaSubscriptionsDeleteSubscription`  | added  | `deleteSubscription`      |
| `PUT /media/subscriptions/{subscriptionId}`       | `mediaSubscriptionsPutSubscription`     | added  | `updateSubscription`      |
| `PUT /media/subscriptions/{subscriptionId}/move`  | `mediaSubscriptionsPutSubscriptionMove` | added  | `moveSubscription`        |
| `GET /media/subscriptions/scheduled`              | `mediaSubscriptionsGetScheduled`        | added  | `getScheduledRecordings`  |
| `GET /media/subscriptions/template`               | `mediaSubscriptionsGetTemplate`         | added  | `getSubscriptionTemplate` |

## Provider

| Request                              | Plex calls it               | Status | Here                    |
| ------------------------------------ | --------------------------- | ------ | ----------------------- |
| `GET /media/providers`               | `getMediaProviders`         | added  | `getMediaProviders`     |
| `POST /media/providers`              | `postMediaProviders`        | added  | `addMediaProvider`      |
| `POST /media/providers/refresh`      | `postMediaProvidersRefresh` | added  | `refreshMediaProviders` |
| `DELETE /media/providers/{provider}` | `deleteMediaProvider`       | added  | `deleteMediaProvider`   |

## Metadata Agents

| Request                                                               | Plex calls it                          | Status | Here                              |
| --------------------------------------------------------------------- | -------------------------------------- | ------ | --------------------------------- |
| `GET /media/providers/metadata`                                       | `getMetadataAgentProviders`            | added  | `getMetadataProviders`            |
| `POST /media/providers/metadata`                                      | `postMetadataAgentProviders`           | added  | `addMetadataProvider`             |
| `GET /media/providers/metadata/{providerId}`                          | `getMetadataAgentProvider`             | added  | `getMetadataProvider`             |
| `PUT /media/providers/metadata/{providerId}`                          | `putMetadataAgentProvider`             | added  | `updateMetadataProvider`          |
| `DELETE /media/providers/metadata/{providerId}`                       | `deleteMetadataAgentProvider`          | added  | `deleteMetadataProvider`          |
| `GET /media/providers/metadata/group`                                 | `getMetadataAgentProviderGroups`       | added  | `getMetadataProviderGroups`       |
| `POST /media/providers/metadata/group`                                | `postMetadataAgentProviderGroups`      | added  | `createMetadataProviderGroup`     |
| `GET /media/providers/metadata/group/{groupId}`                       | `getMetadataAgentProviderGroup`        | added  | `getMetadataProviderGroup`        |
| `PUT /media/providers/metadata/group/{groupId}`                       | `putMetadataAgentProviderGroup`        | added  | `updateMetadataProviderGroup`     |
| `DELETE /media/providers/metadata/group/{groupId}`                    | `deleteMetadataAgentProviderGroup`     | added  | `deleteMetadataProviderGroup`     |
| `PUT /media/providers/metadata/group/{groupId}/items/{providerId}`    | `putMetadataAgentProviderGroupItem`    | added  | `addToMetadataProviderGroup`      |
| `DELETE /media/providers/metadata/group/{groupId}/items/{providerId}` | `deleteMetadataAgentProviderGroupItem` | added  | `removeFromMetadataProviderGroup` |

## Transcoder

| Request                                                | Plex calls it        | Status | Here                       |
| ------------------------------------------------------ | -------------------- | ------ | -------------------------- |
| `GET /photo/:/transcode`                               | `imageTranscode`     | added  | `openTranscodedImage`      |
| `GET /{transcodeType}/:/transcode/universal/decision`  | `transcodeDecision`  | added  | `getTranscodeDecision`     |
| `POST /{transcodeType}/:/transcode/universal/fallback` | `transcodeFallback`  | added  | `triggerTranscodeFallback` |
| `GET /{transcodeType}/:/transcode/universal/start.*`   | `transcodeStart`     | added  | `openTranscode`            |
| `GET /{transcodeType}/:/transcode/universal/subtitles` | `transcodeSubtitles` | added  | `openTranscodedSubtitles`  |

## Playlist

| Request                             | Plex calls it         | Status | Here               |
| ----------------------------------- | --------------------- | ------ | ------------------ |
| `GET /playlists`                    | `playlistGetSlash`    | added  | `getPlaylists`     |
| `GET /playlists/{playlistId}`       | `playlistGetPlaylist` | added  | `getPlaylist`      |
| `GET /playlists/{playlistId}/items` | `playlistGetItems`    | added  | `getPlaylistItems` |

## Library Playlists

| Request                                                                 | Plex calls it                        | Status | Here                        |
| ----------------------------------------------------------------------- | ------------------------------------ | ------ | --------------------------- |
| `POST /playlists`                                                       | `playlistPostSlash`                  | added  | `createPlaylist`            |
| `DELETE /playlists/{playlistId}`                                        | `playlistDeletePlaylist`             | added  | `deletePlaylist`            |
| `PUT /playlists/{playlistId}`                                           | `playlistPutPlaylist`                | added  | `updatePlaylist`            |
| `DELETE /playlists/{playlistId}/items`                                  | `playlistDeleteItems`                | added  | `clearPlaylist`             |
| `PUT /playlists/{playlistId}/items`                                     | `playlistPutItems`                   | added  | `addToPlaylist`             |
| `GET /playlists/{playlistId}/items/{generatorId}`                       | `playlistGetItemsGenerator`          | added  | `getOptimizedVersion`       |
| `DELETE /playlists/{playlistId}/items/{generatorId}`                    | `playlistDeleteItemsGenerator`       | added  | `removeFromPlaylist`        |
| `PUT /playlists/{playlistId}/items/{generatorId}`                       | `playlistPutItemsGenerator`          | added  | `updateOptimizedVersion`    |
| `GET /playlists/{playlistId}/items/{generatorId}/items`                 | `playlistGetItemsGeneratorItems`     | added  | `getOptimizedVersionItems`  |
| `PUT /playlists/{playlistId}/items/{generatorId}/{metadataId}/{action}` | `playlistPutItemsGeneratorReprocess` | added  | `reprocessOptimizedVersion` |
| `PUT /playlists/{playlistId}/items/{playlistItemId}/move`               | `playlistPutItemsMove`               | added  | `movePlaylistItem`          |
| `GET /playlists/{playlistId}/generators`                                | `playlistGetGenerators`              | added  | `getPlaylistGenerators`     |
| `POST /playlists/upload`                                                | `playlistPostUpload`                 | added  | `importPlaylists`           |

## Play Queue

| Request                                                      | Plex calls it                     | Status | Here                  |
| ------------------------------------------------------------ | --------------------------------- | ------ | --------------------- |
| `POST /playQueues`                                           | `playQueuePostSlash`              | added  | `createPlayQueue`     |
| `GET /playQueues/{playQueueId}`                              | `playQueueQueueGetSlash`          | added  | `getPlayQueue`        |
| `PUT /playQueues/{playQueueId}`                              | `playQueueQueuePutSlash`          | added  | `addToPlayQueue`      |
| `DELETE /playQueues/{playQueueId}/items`                     | `playQueueQueueDeleteItems`       | added  | `clearPlayQueue`      |
| `DELETE /playQueues/{playQueueId}/items/{playQueueItemId}`   | `playQueueQueueDeleteItemsItem`   | added  | `removeFromPlayQueue` |
| `PUT /playQueues/{playQueueId}/items/{playQueueItemId}/move` | `playQueueQueuePutItemsMove`      | added  | `movePlayQueueItem`   |
| `PUT /playQueues/{playQueueId}/reset`                        | `playQueuePlayQueueReset`         | added  | `resetPlayQueue`      |
| `PUT /playQueues/{playQueueId}/shuffle`                      | `playQueueQueuePutItemsShuffle`   | added  | `shufflePlayQueue`    |
| `PUT /playQueues/{playQueueId}/unshuffle`                    | `playQueueQueuePutItemsUnshuffle` | added  | `unshufflePlayQueue`  |

## UltraBlur

| Request                          | Plex calls it        | Status | Here                 |
| -------------------------------- | -------------------- | ------ | -------------------- |
| `GET /services/ultrablur/colors` | `ultraBlurGetColors` | added  | `getUltraBlurColors` |
| `GET /services/ultrablur/image`  | `ultraBlurGetImage`  | added  | `openUltraBlurImage` |

## Status

| Request                                       | Plex calls it         | Status | Here                  |
| --------------------------------------------- | --------------------- | ------ | --------------------- |
| `GET /status/sessions`                        | `statusGetSlash`      | added  | `getPlaybackSessions` |
| `GET /status/sessions/background`             | `statusGetBackground` | added  | `getBackgroundTasks`  |
| `GET /status/sessions/history/all`            | `statusGetHistoryAll` | added  | `getHistory`          |
| `GET /status/sessions/history/{historyId}`    | `statusGetHistory`    | added  | `getHistoryItem`      |
| `DELETE /status/sessions/history/{historyId}` | `statusDeleteHistory` | added  | `deleteHistoryItem`   |
| `POST /status/sessions/terminate`             | `statusPostTerminate` | added  | `terminateSession`    |

## Updater

| Request               | Plex calls it      | Status | Here              |
| --------------------- | ------------------ | ------ | ----------------- |
| `GET /updater/status` | `updaterGetStatus` | added  | `getUpdateStatus` |
| `PUT /updater/check`  | `updaterPutCheck`  | added  | `checkForUpdates` |
| `PUT /updater/apply`  | `updaterPutApply`  | added  | `applyUpdates`    |
