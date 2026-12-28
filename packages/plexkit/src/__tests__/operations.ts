import type { GenericSchema } from "valibot";
import * as plexkit from "../index.js";

/** One call of each operation, and what should go out for it. The ids have a slash in them and the texts an `&`, as those have to be escaped. */
export interface Operation {
  /** What Plex calls it. */
  readonly id: string;
  readonly run: (options: plexkit.RequestOptions) => Promise<unknown>;
  /** The method, the path and the query. */
  readonly sent: string;
  /** What its answer is described by, if that's JSON. */
  readonly answer?: GenericSchema;
}

export const operations: readonly Operation[] = [
  {
    id: "getSlash",
    run: async (options) => plexkit.getServerInfo(options),
    sent: "GET /",
    answer: plexkit.serverInfoSchema
  },
  {
    id: "eventsourceGetSlash",
    run: async (options) =>
      plexkit.openEvents({ filters: ["a/b", "c"] }, options),
    sent: "GET /:/eventsource/notifications?filters=a%2Fb%2Cc"
  },
  {
    id: "preferencesGetSlash",
    run: async (options) => plexkit.getPreferences(options),
    sent: "GET /:/prefs",
    answer: plexkit.preferencesSchema
  },
  {
    id: "preferencesPutSlash",
    run: async (options) =>
      plexkit.setPreferences({ prefs: { "a b": "c&d", on: true } }, options),
    sent: "PUT /:/prefs?a+b=c%26d&on=1"
  },
  {
    id: "preferencesGetGet",
    run: async (options) => plexkit.getPreference({ id: "1/2" }, options),
    sent: "GET /:/prefs/get?id=1%2F2",
    answer: plexkit.preferencesSchema
  },
  {
    id: "putRate",
    run: async (options) =>
      plexkit.rateItem({ ratingKey: "1/2", rating: 0.5, ratedAt: 3 }, options),
    sent: "PUT /:/rate?key=1%2F2&rating=0.5&ratedAt=3&identifier=com.plexapp.plugins.library"
  },
  {
    id: "putScrobble",
    run: async (options) =>
      plexkit.markPlayed(
        {
          ratingKey: "1/2",
          uri: "server://abc/com.plexapp.plugins.library/library/metadata/1"
        },
        options
      ),
    sent: "PUT /:/scrobble?key=1%2F2&uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1&identifier=com.plexapp.plugins.library"
  },
  {
    id: "preferenceSettingsGetSlash",
    run: async (options) =>
      plexkit.getSettings({ group: ["a/b", "c"], includeMeta: true }, options),
    sent: "GET /:/settings?group=a%2Fb%2Cc&includeMeta=1",
    answer: plexkit.settingsSchema
  },
  {
    id: "preferenceSettingsPatchSlash",
    run: async (options) =>
      plexkit.updateSettings(
        {
          settings: {
            FriendlyName: "Den",
            ButlerSchedule: { start: 5400, end: 18900 }
          }
        },
        options
      ),
    sent: "PATCH /:/settings",
    answer: plexkit.settingsSchema
  },
  {
    id: "preferenceSettingsGetId",
    run: async (options) => plexkit.getSetting({ id: "1/2" }, options),
    sent: "GET /:/settings/1%2F2",
    answer: plexkit.settingsSchema
  },
  {
    id: "timelinePostSlash",
    run: async (options) =>
      plexkit.reportTimeline(
        {
          ratingKey: "1/2",
          key: "1/2",
          state: "playing",
          time: 3,
          duration: 3,
          playQueueItemID: "1/2",
          continuing: true,
          updated: 3,
          offline: true,
          timeToFirstFrame: 3,
          timeStalled: 3,
          bandwidth: 3,
          bufferedTime: 3,
          bufferedSize: 3,
          sessionIdentifier: "1/2"
        },
        options
      ),
    sent: "POST /:/timeline?ratingKey=1%2F2&key=1%2F2&state=playing&time=3&duration=3&playQueueItemID=1%2F2&continuing=1&updated=3&offline=1&timeToFirstFrame=3&timeStalled=3&bandwidth=3&bufferedTime=3&bufferedSize=3",
    answer: plexkit.timelineAnswerSchema
  },
  {
    id: "putUnscrobble",
    run: async (options) =>
      plexkit.markUnplayed(
        {
          ratingKey: "1/2",
          uri: "server://abc/com.plexapp.plugins.library/library/metadata/1"
        },
        options
      ),
    sent: "PUT /:/unscrobble?key=1%2F2&uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1&identifier=com.plexapp.plugins.library"
  },
  {
    id: "activitiesGetSlash",
    run: async (options) => plexkit.getActivities(options),
    sent: "GET /activities",
    answer: plexkit.activitiesSchema
  },
  {
    id: "activitiesDeleteActivity",
    run: async (options) => plexkit.cancelActivity({ uuid: "1/2" }, options),
    sent: "DELETE /activities/1%2F2"
  },
  {
    id: "butlerGetSlash",
    run: async (options) => plexkit.getButlerTasks(options),
    sent: "GET /butler",
    answer: plexkit.butlerTasksSchema
  },
  {
    id: "butlerPostSlash",
    run: async (options) => plexkit.startButlerTasks(options),
    sent: "POST /butler"
  },
  {
    id: "butlerDeleteSlash",
    run: async (options) => plexkit.stopButlerTasks(options),
    sent: "DELETE /butler"
  },
  {
    id: "butlerPostTask",
    run: async (options) => plexkit.startButlerTask({ task: "1/2" }, options),
    sent: "POST /butler/1%2F2"
  },
  {
    id: "butlerDeleteTask",
    run: async (options) => plexkit.stopButlerTask({ task: "1/2" }, options),
    sent: "DELETE /butler/1%2F2"
  },
  {
    id: "downloadQueuePost",
    run: async (options) => plexkit.createDownloadQueue(options),
    sent: "POST /downloadQueue",
    answer: plexkit.downloadQueuesSchema
  },
  {
    id: "downloadQueueGetQueue",
    run: async (options) => plexkit.getDownloadQueue({ queueId: 7 }, options),
    sent: "GET /downloadQueue/7",
    answer: plexkit.downloadQueuesSchema
  },
  {
    id: "downloadQueuePostQueueAdd",
    run: async (options) =>
      plexkit.addToDownloadQueue(
        {
          queueId: 7,
          keys: ["/library/metadata/3", "/library/metadata/6"],
          videoBitrate: 4000,
          directPlay: false
        },
        options
      ),
    sent: "POST /downloadQueue/7/add?keys=%2Flibrary%2Fmetadata%2F3%2C%2Flibrary%2Fmetadata%2F6&videoBitrate=4000&directPlay=0",
    answer: plexkit.addedDownloadsSchema
  },
  {
    id: "downloadQueueGetQueueItemItemMedia",
    run: async (options) =>
      plexkit.openDownload({ queueId: 7, itemId: 7 }, options),
    sent: "GET /downloadQueue/7/item/7/media"
  },
  {
    id: "downloadQueueGetQueueItemItemDecision",
    run: async (options) =>
      plexkit.getDownloadDecision({ queueId: 7, itemId: 7 }, options),
    sent: "GET /downloadQueue/7/item/7/decision",
    answer: plexkit.transcodeDecisionSchema
  },
  {
    id: "downloadQueueGetQueueItems",
    run: async (options) => plexkit.getDownloadItems({ queueId: 7 }, options),
    sent: "GET /downloadQueue/7/items",
    answer: plexkit.downloadItemsSchema
  },
  {
    id: "downloadQueueGetQueueItemsItem",
    run: async (options) =>
      plexkit.getDownloadItem({ queueId: 7, itemId: [7, 8] }, options),
    sent: "GET /downloadQueue/7/items/7,8",
    answer: plexkit.downloadItemsSchema
  },
  {
    id: "downloadQueueDeleteQueueItemsItem",
    run: async (options) =>
      plexkit.removeDownloadItems({ queueId: 7, itemId: [7, 8] }, options),
    sent: "DELETE /downloadQueue/7/items/7,8"
  },
  {
    id: "downloadQueuePostQueueItemsItemRestart",
    run: async (options) =>
      plexkit.restartDownloadItems({ queueId: 7, itemId: [7, 8] }, options),
    sent: "POST /downloadQueue/7/items/7,8/restart"
  },
  {
    id: "getIdentity",
    run: async (options) => plexkit.getIdentity(options),
    sent: "GET /identity",
    answer: plexkit.identitySchema
  },
  {
    id: "hubsGetSlash",
    run: async (options) =>
      plexkit.getHubs(
        {
          count: 3,
          onlyTransient: true,
          identifier: ["a/b", "c"],
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /hubs?count=3&onlyTransient=1&identifier=a%2Fb%2Cc",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "hubsGetItems",
    run: async (options) =>
      plexkit.getHubItems(
        { identifier: ["a/b", "c"], count: 3, page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /hubs/items?identifier=a%2Fb%2Cc&count=3",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "hubsGetContinueWatching",
    run: async (options) =>
      plexkit.getContinueWatching(
        { count: 3, page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /hubs/continueWatching?count=3",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "hubsGetPopularInLibraries",
    run: async (options) =>
      plexkit.getPopularHubs(
        {
          count: 3,
          contentDirectoryID: ["a/b", "c"],
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /hubs/popularInLibraries?count=3&contentDirectoryID=a%2Fb%2Cc",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "hubsGetPromoted",
    run: async (options) =>
      plexkit.getPromotedHubs(
        { count: 3, page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /hubs/promoted?count=3",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "hubsGetMetadataMetadata",
    run: async (options) =>
      plexkit.getMetadataHubs(
        {
          ratingKey: "1/2",
          count: 3,
          onlyTransient: true,
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /hubs/metadata/1%2F2?count=3&onlyTransient=1",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "hubsGetMetadataMetadataRelated",
    run: async (options) =>
      plexkit.getRelatedHubs(
        {
          ratingKey: "1/2",
          count: 3,
          onlyTransient: true,
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /hubs/metadata/1%2F2/related?count=3&onlyTransient=1",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "hubsGetMetadataMetadataPostplay",
    run: async (options) =>
      plexkit.getPostplayHubs(
        {
          ratingKey: "1/2",
          count: 3,
          onlyTransient: true,
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /hubs/metadata/1%2F2/postplay?count=3&onlyTransient=1",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "hubsGetSearch",
    run: async (options) =>
      plexkit.search({ query: "a & b", sectionId: "5", limit: 3 }, options),
    sent: "GET /hubs/search?query=a+%26+b&sectionId=5&limit=3",
    answer: plexkit.hubsSchema
  },
  {
    id: "hubsSearchGetVoice",
    run: async (options) =>
      plexkit.searchByVoice(
        { query: "a & b", type: 3, limit: 3, page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /hubs/search/voice?query=a+%26+b&type=3&limit=3",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "hubsGetSection",
    run: async (options) =>
      plexkit.getSectionHubs(
        {
          sectionId: "1/2",
          count: 3,
          onlyTransient: true,
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /hubs/sections/1%2F2?count=3&onlyTransient=1",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "hubsSectionsSectionManageGetSlash",
    run: async (options) =>
      plexkit.getManagedHubs({ sectionId: "1/2", ratingKey: "1/2" }, options),
    sent: "GET /hubs/sections/1%2F2/manage?metadataItemId=1%2F2",
    answer: plexkit.managedHubsSchema
  },
  {
    id: "hubsSectionsSectionManageDeleteSlash",
    run: async (options) =>
      plexkit.resetManagedHubs({ sectionId: "1/2" }, options),
    sent: "DELETE /hubs/sections/1%2F2/manage"
  },
  {
    id: "hubsSectionsSectionManagePostSlash",
    run: async (options) =>
      plexkit.createManagedHub(
        {
          sectionId: "1/2",
          ratingKey: "1/2",
          promotedToRecommended: true,
          promotedToOwnHome: true,
          promotedToSharedHome: true
        },
        options
      ),
    sent: "POST /hubs/sections/1%2F2/manage?metadataItemId=1%2F2&promotedToRecommended=1&promotedToOwnHome=1&promotedToSharedHome=1"
  },
  {
    id: "hubsSectionsSectionManagePutMove",
    run: async (options) =>
      plexkit.moveManagedHub(
        { sectionId: "1/2", identifier: "1/2", after: "1/2" },
        options
      ),
    sent: "PUT /hubs/sections/1%2F2/manage/move?identifier=1%2F2&after=1%2F2",
    answer: plexkit.managedHubsSchema
  },
  {
    id: "hubsSectionsSectionManagePutIdentifier",
    run: async (options) =>
      plexkit.updateManagedHub(
        {
          sectionId: "1/2",
          identifier: "1/2",
          promotedToRecommended: true,
          promotedToOwnHome: true,
          promotedToSharedHome: true
        },
        options
      ),
    sent: "PUT /hubs/sections/1%2F2/manage/1%2F2?promotedToRecommended=1&promotedToOwnHome=1&promotedToSharedHome=1"
  },
  {
    id: "hubsSectionsSectionManageDeleteIdentifier",
    run: async (options) =>
      plexkit.deleteManagedHub(
        { sectionId: "1/2", identifier: "1/2" },
        options
      ),
    sent: "DELETE /hubs/sections/1%2F2/manage/1%2F2"
  },
  {
    id: "libraryGetAll",
    run: async (options) =>
      plexkit.getLibraryItems(
        {
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] },
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /library/all?year%3E%3E=2000&unwatched=1&genre=1%2C2",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryDeleteCaches",
    run: async (options) => plexkit.deleteLibraryCaches(options),
    sent: "DELETE /library/caches"
  },
  {
    id: "libraryPutCleanBundles",
    run: async (options) => plexkit.cleanBundles(options),
    sent: "PUT /library/clean/bundles"
  },
  {
    id: "libraryCollectionPostSlash",
    run: async (options) =>
      plexkit.createCollection(
        {
          sectionId: "1/2",
          title: "1/2",
          type: 3,
          smart: true,
          uri: "server://abc/com.plexapp.plugins.library/library/metadata/1"
        },
        options
      ),
    sent: "POST /library/collections?sectionId=1%2F2&title=1%2F2&type=3&smart=1&uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryCollectionCollectionGetComposite",
    run: async (options) =>
      plexkit.openCollectionImage(
        {
          collectionId: "1/2",
          updatedAt: 7,
          composite: { width: 100, media: "art" }
        },
        options
      ),
    sent: "GET /library/collections/1%2F2/composite/7?width=100&media=art"
  },
  {
    id: "libraryCollectionCollectionGetItems",
    run: async (options) =>
      plexkit.getCollectionItems(
        { collectionId: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /library/collections/1%2F2/items",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryCollectionCollectionPutItems",
    run: async (options) =>
      plexkit.addToCollection(
        {
          collectionId: "1/2",
          uri: "server://abc/com.plexapp.plugins.library/library/metadata/1"
        },
        options
      ),
    sent: "PUT /library/collections/1%2F2/items?uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryCollectionCollectionPutItemsItem",
    run: async (options) =>
      plexkit.removeFromCollection(
        { collectionId: "1/2", itemId: "1/2" },
        options
      ),
    sent: "PUT /library/collections/1%2F2/items/1%2F2",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryCollectionCollectionPutItemsItemMove",
    run: async (options) =>
      plexkit.moveCollectionItem(
        { collectionId: "1/2", itemId: "1/2", after: "1/2" },
        options
      ),
    sent: "PUT /library/collections/1%2F2/items/1%2F2/move?after=1%2F2",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryPostFile",
    run: async (options) =>
      plexkit.ingestFile(
        {
          url: "https://a.example/x?y=1&z=2",
          virtualFilePath: "1/2",
          computeHashes: true,
          ingestNonMatches: true,
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "POST /library/file?url=https%3A%2F%2Fa.example%2Fx%3Fy%3D1%26z%3D2&virtualFilePath=1%2F2&computeHashes=1&ingestNonMatches=1",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryGetMatches",
    run: async (options) =>
      plexkit.findMatches(
        {
          type: 3,
          title: "1/2",
          year: 3,
          guid: "1/2",
          path: "1/2",
          parentTitle: "1/2",
          grandparentTitle: "1/2",
          grandparentYear: 3,
          parentIndex: 3,
          index: 3,
          originallyAvailableAt: "1/2",
          includeFullMetadata: true,
          includeAncestorMetadata: true,
          includeAlternateMetadataSources: true,
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /library/matches?type=3&title=1%2F2&year=3&guid=1%2F2&path=1%2F2&parentTitle=1%2F2&grandparentTitle=1%2F2&grandparentYear=3&parentIndex=3&index=3&originallyAvailableAt=1%2F2&includeFullMetadata=1&includeAncestorMetadata=1&includeAlternateMetadataSources=1",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryGetMediaMediaChapterImagesChapter",
    run: async (options) =>
      plexkit.openChapterImage({ mediaId: 7, chapter: 3 }, options),
    sent: "GET /library/media/7/chapterImages/3"
  },
  {
    id: "libraryMetadataGetSlash",
    run: async (options) =>
      plexkit.getMetadata(
        {
          ratingKey: ["1/2", "3"],
          checkFiles: true,
          asyncCheckFiles: true,
          checkFileAvailability: true,
          skipRefresh: true,
          asyncRefreshAnalysis: true,
          asyncRefreshLocalMediaAgent: true,
          asyncAugmentMetadata: true,
          augmentCount: 3,
          includeOptionalElements: ["a/b", "c"]
        },
        options
      ),
    sent: "GET /library/metadata/1%2F2,3?checkFiles=1&asyncCheckFiles=1&checkFileAvailability=1&skipRefresh=1&asyncRefreshAnalysis=1&asyncRefreshLocalMediaAgent=1&asyncAugmentMetadata=1&augmentCount=3&includeOptionalElements=a%2Fb%2Cc",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryMetadataPutSlash",
    run: async (options) =>
      plexkit.updateMetadata(
        { ratingKey: ["1/2", "3"], fields: { "a b": "c&d", on: true } },
        options
      ),
    sent: "PUT /library/metadata/1%2F2,3?a+b=c%26d&on=1"
  },
  {
    id: "libraryMetadataDeleteSlash",
    run: async (options) =>
      plexkit.deleteMetadata({ ratingKey: "1/2", proxy: false }, options),
    sent: "DELETE /library/metadata/1%2F2?proxy=0"
  },
  {
    id: "libraryMetadataPutAddetect",
    run: async (options) => plexkit.detectAds({ ratingKey: "1/2" }, options),
    sent: "PUT /library/metadata/1%2F2/addetect"
  },
  {
    id: "libraryMetadataGetAllLeaves",
    run: async (options) =>
      plexkit.getLeaves(
        { ratingKey: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /library/metadata/1%2F2/allLeaves",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryMetadataPutAnalyze",
    run: async (options) =>
      plexkit.analyzeMetadata(
        { ratingKey: "1/2", thumbOffset: 0.5, artOffset: 0.5 },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/analyze?thumbOffset=0.5&artOffset=0.5"
  },
  {
    id: "libraryMetadataPutChapterThumbs",
    run: async (options) =>
      plexkit.generateChapterImages({ ratingKey: "1/2", force: true }, options),
    sent: "PUT /library/metadata/1%2F2/chapterThumbs?force=1"
  },
  {
    id: "libraryMetadataPutCredits",
    run: async (options) =>
      plexkit.detectCredits(
        { ratingKey: "1/2", force: true, manual: true },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/credits?force=1&manual=1"
  },
  {
    id: "libraryMetadataGetExtras",
    run: async (options) =>
      plexkit.getExtras(
        { ratingKey: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /library/metadata/1%2F2/extras",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryMetadataPostExtras",
    run: async (options) =>
      plexkit.addExtra(
        {
          ratingKey: "1/2",
          url: "https://a.example/x?y=1&z=2",
          title: "1/2",
          extraType: 3
        },
        options
      ),
    sent: "POST /library/metadata/1%2F2/extras?url=https%3A%2F%2Fa.example%2Fx%3Fy%3D1%26z%3D2&title=1%2F2&extraType=3"
  },
  {
    id: "libraryMetadataGetFile",
    run: async (options) =>
      plexkit.openBundleFile(
        { ratingKey: "1/2", url: "https://a.example/x?y=1&z=2" },
        options
      ),
    sent: "GET /library/metadata/1%2F2/file?url=https%3A%2F%2Fa.example%2Fx%3Fy%3D1%26z%3D2"
  },
  {
    id: "libraryMetadataPutIndex",
    run: async (options) =>
      plexkit.generatePreviews({ ratingKey: "1/2", force: true }, options),
    sent: "PUT /library/metadata/1%2F2/index?force=1"
  },
  {
    id: "libraryMetadataPutIntro",
    run: async (options) =>
      plexkit.detectIntros(
        { ratingKey: "1/2", force: true, threshold: 0.5 },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/intro?force=1&threshold=0.5"
  },
  {
    id: "libraryMetadataPostMarker",
    run: async (options) =>
      plexkit.createMarker(
        {
          ratingKey: "1/2",
          type: 3,
          startTimeOffset: 3,
          endTimeOffset: 3,
          attributes: { "a b": "c&d", on: true }
        },
        options
      ),
    sent: "POST /library/metadata/1%2F2/marker?attributes%5Ba+b%5D=c%26d&attributes%5Bon%5D=1&type=3&startTimeOffset=3&endTimeOffset=3",
    answer: plexkit.markerSchema
  },
  {
    id: "libraryMetadataDeleteMarkerMarker",
    run: async (options) =>
      plexkit.deleteMarker({ ratingKey: "1/2", markerId: 7 }, options),
    sent: "DELETE /library/metadata/1%2F2/marker/7"
  },
  {
    id: "libraryMetadataPutMarkerMarker",
    run: async (options) =>
      plexkit.updateMarker(
        {
          ratingKey: "1/2",
          markerId: 7,
          type: 3,
          startTimeOffset: 3,
          endTimeOffset: 3,
          attributes: { "a b": "c&d", on: true }
        },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/marker/7?attributes%5Ba+b%5D=c%26d&attributes%5Bon%5D=1&type=3&startTimeOffset=3&endTimeOffset=3",
    answer: plexkit.markerSchema
  },
  {
    id: "libraryMetadataPutMatch",
    run: async (options) =>
      plexkit.matchMetadata(
        { ratingKey: "1/2", guid: "1/2", name: "1/2", year: 3 },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/match?guid=1%2F2&name=1%2F2&year=3"
  },
  {
    id: "libraryMetadataGetMatches",
    run: async (options) =>
      plexkit.getMetadataMatches(
        {
          ratingKey: "1/2",
          title: "1/2",
          parentTitle: "1/2",
          year: 3,
          agent: "1/2",
          language: "1/2",
          manual: true
        },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/matches?title=1%2F2&parentTitle=1%2F2&year=3&agent=1%2F2&language=1%2F2&manual=1",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryMetadataDeleteMediaMediaItem",
    run: async (options) =>
      plexkit.deleteMedia(
        { ratingKey: "1/2", mediaId: 7, proxy: false },
        options
      ),
    sent: "DELETE /library/metadata/1%2F2/media/7?proxy=0"
  },
  {
    id: "libraryMetadataPutMerge",
    run: async (options) =>
      plexkit.mergeMetadata(
        { ratingKey: "1/2", others: ["a/b", "c"] },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/merge?ids=a%2Fb%2Cc"
  },
  {
    id: "libraryMetadataGetNearest",
    run: async (options) =>
      plexkit.getNearestTracks(
        {
          ratingKey: "1/2",
          limit: 3,
          maxDistance: 0.5,
          excludeParentID: "1/2",
          excludeGrandparentID: "1/2"
        },
        options
      ),
    sent: "GET /library/metadata/1%2F2/nearest?limit=3&maxDistance=0.5&excludeParentID=1%2F2&excludeGrandparentID=1%2F2",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryMetadataPutPrefs",
    run: async (options) =>
      plexkit.setMetadataPreferences(
        { ratingKey: "1/2", prefs: { "a b": "c&d", on: true } },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/prefs?a+b=c%26d&on=1"
  },
  {
    id: "libraryMetadataPutRefresh",
    run: async (options) =>
      plexkit.refreshMetadata(
        { ratingKey: "1/2", agent: "1/2", markUpdated: true },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/refresh?agent=1%2F2&markUpdated=1"
  },
  {
    id: "libraryMetadataGetRelated",
    run: async (options) =>
      plexkit.getRelatedItems({ ratingKey: "1/2" }, options),
    sent: "GET /library/metadata/1%2F2/related",
    answer: plexkit.metadataHubsSchema
  },
  {
    id: "libraryMetadataGetSimilar",
    run: async (options) =>
      plexkit.getSimilarItems({ ratingKey: "1/2", count: 3 }, options),
    sent: "GET /library/metadata/1%2F2/similar?count=3",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryMetadataPutSplit",
    run: async (options) =>
      plexkit.splitMetadata({ ratingKey: "1/2" }, options),
    sent: "PUT /library/metadata/1%2F2/split"
  },
  {
    id: "libraryMetadataPostSubtitles",
    run: async (options) =>
      plexkit.addSubtitles(
        {
          ratingKey: "1/2",
          data: "1\n00:00 --> 00:01\nHello",
          title: "a & b",
          format: "srt",
          language: "en",
          forced: true,
          hearingImpaired: false,
          mediaItemID: 7
        },
        options
      ),
    sent: "POST /library/metadata/1%2F2/subtitles?title=a+%26+b&format=srt&language=en&forced=1&hearingImpaired=0&mediaItemID=7"
  },
  {
    id: "libraryMetadataGetTree",
    run: async (options) =>
      plexkit.getMetadataTree({ ratingKey: "1/2" }, options),
    sent: "GET /library/metadata/1%2F2/tree",
    answer: plexkit.metadataTreeSchema
  },
  {
    id: "libraryMetadataPutUnmatch",
    run: async (options) =>
      plexkit.unmatchMetadata({ ratingKey: "1/2" }, options),
    sent: "PUT /library/metadata/1%2F2/unmatch"
  },
  {
    id: "libraryMetadataGetUsersTop",
    run: async (options) => plexkit.getTopUsers({ ratingKey: "1/2" }, options),
    sent: "GET /library/metadata/1%2F2/users/top",
    answer: plexkit.topUsersSchema
  },
  {
    id: "libraryMetadataPutVoiceActivity",
    run: async (options) =>
      plexkit.detectVoiceActivity(
        { ratingKey: "1/2", force: true, manual: true },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/voiceActivity?force=1&manual=1"
  },
  {
    id: "libraryMetadataPutAnalyzeLoudness",
    run: async (options) =>
      plexkit.analyzeLoudness(
        { ratingKey: "1/2", force: true, manual: true },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/analyzeLoudness?force=1&manual=1"
  },
  {
    id: "libraryMetadataPostElement",
    run: async (options) =>
      plexkit.uploadArtwork(
        {
          ratingKey: "1/2",
          element: "thumb",
          url: "https://a.example/x?y=1&z=2"
        },
        options
      ),
    sent: "POST /library/metadata/1%2F2/thumb?url=https%3A%2F%2Fa.example%2Fx%3Fy%3D1%26z%3D2"
  },
  {
    id: "libraryMetadataPutElement",
    run: async (options) =>
      plexkit.setArtwork(
        {
          ratingKey: "1/2",
          element: "thumb",
          url: "https://a.example/x?y=1&z=2"
        },
        options
      ),
    sent: "PUT /library/metadata/1%2F2/thumb?url=https%3A%2F%2Fa.example%2Fx%3Fy%3D1%26z%3D2"
  },
  {
    id: "libraryMetadataDeleteElement",
    run: async (options) =>
      plexkit.deleteArtwork({ ratingKey: "1/2", element: "thumb" }, options),
    sent: "DELETE /library/metadata/1%2F2/thumb"
  },
  {
    id: "libraryMetadataGetElement",
    run: async (options) =>
      plexkit.openArtwork(
        { ratingKey: "1/2", element: "thumb", timestamp: 7 },
        options
      ),
    sent: "GET /library/metadata/1%2F2/thumb/7"
  },
  {
    id: "libraryGetMetadataAugmentationsAugmentation",
    run: async (options) =>
      plexkit.waitForAugmentation(
        { augmentationId: "1/2", wait: true },
        options
      ),
    sent: "GET /library/metadata/augmentations/1%2F2?wait=1"
  },
  {
    id: "libraryPutOptimize",
    run: async (options) => plexkit.optimizeDatabase({ async: false }, options),
    sent: "PUT /library/optimize?async=0"
  },
  {
    id: "libraryPutPartsPart",
    run: async (options) =>
      plexkit.selectStreams(
        { partId: 7, audioStreamID: 7, subtitleStreamID: 7, allParts: true },
        options
      ),
    sent: "PUT /library/parts/7?audioStreamID=7&subtitleStreamID=7&allParts=1"
  },
  {
    id: "libraryGetPartsPartIndexesIndex",
    run: async (options) =>
      plexkit.openPreviewIndex(
        { partId: 7, index: "sd", interval: 3 },
        options
      ),
    sent: "GET /library/parts/7/indexes/sd?interval=3"
  },
  {
    id: "libraryGetPartsPartIndexesIndexOffset",
    run: async (options) =>
      plexkit.openPreviewImage({ partId: 7, offset: 3, index: "sd" }, options),
    sent: "GET /library/parts/7/indexes/sd/3"
  },
  {
    id: "libraryGetPartsPartChangestampFilename",
    run: async (options) =>
      plexkit.openPart(
        { key: "/library/parts/7/1700000000/file.flac", download: true },
        options
      ),
    sent: "GET /library/parts/7/1700000000/file.flac?download=1"
  },
  {
    id: "libraryGetPeoplePerson",
    run: async (options) => plexkit.getPerson({ personId: "1/2" }, options),
    sent: "GET /library/people/1%2F2",
    answer: plexkit.libraryTagsSchema
  },
  {
    id: "libraryGetPeoplePersonMedia",
    run: async (options) =>
      plexkit.getPersonItems(
        { personId: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /library/people/1%2F2/media",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "libraryGetRandomArtwork",
    run: async (options) =>
      plexkit.getRandomArtworks({ sections: ["a/b", "c"] }, options),
    sent: "GET /library/randomArtwork?sections=a%2Fb%2Cc",
    answer: plexkit.artworksSchema
  },
  {
    id: "libraryGetSections",
    run: async (options) => plexkit.getSections(options),
    sent: "GET /library/sections/all",
    answer: plexkit.sectionsSchema
  },
  {
    id: "libraryPostSection",
    run: async (options) =>
      plexkit.createSection(
        {
          name: "1/2",
          type: 3,
          agent: "1/2",
          language: "1/2",
          scanner: "1/2",
          locations: ["D:\\a, b", "/c"],
          metadataAgentProviderGroupId: "1/2",
          prefs: { "a b": "c&d", on: true },
          relative: true,
          importFromiTunes: true
        },
        options
      ),
    sent: "POST /library/sections/all?prefs%5Ba+b%5D=c%26d&prefs%5Bon%5D=1&name=1%2F2&type=3&agent=1%2F2&language=1%2F2&scanner=1%2F2&metadataAgentProviderGroupId=1%2F2&relative=1&importFromiTunes=1&locations=D%3A%5Ca%2C+b&locations=%2Fc",
    answer: plexkit.sectionDetailsSchema
  },
  {
    id: "libraryDeleteSectionsAllRefresh",
    run: async (options) => plexkit.stopRefreshingSections(options),
    sent: "DELETE /library/sections/all/refresh"
  },
  {
    id: "libraryGetSectionsPrefs",
    run: async (options) =>
      plexkit.getNewSectionPreferences({ type: 3, agent: "1/2" }, options),
    sent: "GET /library/sections/prefs?type=3&agent=1%2F2",
    answer: plexkit.preferencesSchema
  },
  {
    id: "libraryPostSectionsRefresh",
    run: async (options) => plexkit.refreshSections({ force: true }, options),
    sent: "POST /library/sections/refresh?force=1"
  },
  {
    id: "librarySectionGetSection",
    run: async (options) =>
      plexkit.getSection({ sectionId: "1/2", includeDetails: true }, options),
    sent: "GET /library/sections/1%2F2?includeDetails=1",
    answer: plexkit.sectionDetailsSchema
  },
  {
    id: "libraryDeleteSection",
    run: async (options) =>
      plexkit.deleteSection({ sectionId: "1/2", async: false }, options),
    sent: "DELETE /library/sections/1%2F2?async=0"
  },
  {
    id: "librarySectionPutSection",
    run: async (options) =>
      plexkit.updateSection(
        {
          sectionId: "1/2",
          agent: "1/2",
          name: "1/2",
          language: "1/2",
          scanner: "1/2",
          locations: ["D:\\a, b", "/c"],
          metadataAgentProviderGroupId: "1/2",
          prefs: { "a b": "c&d", on: true }
        },
        options
      ),
    sent: "PUT /library/sections/1%2F2?prefs%5Ba+b%5D=c%26d&prefs%5Bon%5D=1&agent=1%2F2&name=1%2F2&language=1%2F2&scanner=1%2F2&metadataAgentProviderGroupId=1%2F2&locations=D%3A%5Ca%2C+b&locations=%2Fc"
  },
  {
    id: "librarySectionGetAll",
    run: async (options) =>
      plexkit.getSectionItems(
        {
          sectionId: "1/2",
          type: 3,
          sort: "1/2",
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] },
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/all?year%3E%3E=2000&unwatched=1&genre=1%2C2&type=3&sort=1%2F2",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "librarySectionPutAll",
    run: async (options) =>
      plexkit.updateSectionItems(
        {
          sectionId: "1/2",
          type: 10,
          filters: { id: [42, 43] },
          fields: { "title.value": "a & b", "title.locked": true }
        },
        options
      ),
    sent: "PUT /library/sections/1%2F2/all?id=42%2C43&title.value=a+%26+b&title.locked=1&type=10"
  },
  {
    id: "librarySectionGetAllLeaves",
    run: async (options) =>
      plexkit.getSectionLeaves(
        { sectionId: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /library/sections/1%2F2/allLeaves",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "librarySectionGetArts",
    run: async (options) =>
      plexkit.getSectionArtworks({ sectionId: "1/2" }, options),
    sent: "GET /library/sections/1%2F2/arts",
    answer: plexkit.artworksSchema
  },
  {
    id: "librarySectionGetAlbums",
    run: async (options) =>
      plexkit.getSectionAlbums(
        { sectionId: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /library/sections/1%2F2/albums",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "librarySectionPutAnalyze",
    run: async (options) =>
      plexkit.analyzeSection({ sectionId: "1/2" }, options),
    sent: "PUT /library/sections/1%2F2/analyze"
  },
  {
    id: "librarySectionGetAutocomplete",
    run: async (options) =>
      plexkit.autocomplete(
        {
          sectionId: "1/2",
          field: "title",
          query: "a & b",
          type: 10,
          filters: { "year>>": 2000 },
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/autocomplete?year%3E%3E=2000&type=10&title.query=a+%26+b",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "librarySectionGetCategories",
    run: async (options) =>
      plexkit.getSectionCategories({ sectionId: "1/2" }, options),
    sent: "GET /library/sections/1%2F2/categories",
    answer: plexkit.artworksSchema
  },
  {
    id: "librarySectionGetCluster",
    run: async (options) =>
      plexkit.getSectionClusters({ sectionId: "1/2" }, options),
    sent: "GET /library/sections/1%2F2/cluster",
    answer: plexkit.artworksSchema
  },
  {
    id: "librarySectionGetCollections",
    run: async (options) =>
      plexkit.getCollections(
        {
          sectionId: "1/2",
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] },
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/collections?year%3E%3E=2000&unwatched=1&genre=1%2C2",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "librarySectionDeleteCollectionCollection",
    run: async (options) =>
      plexkit.deleteCollection(
        { sectionId: "1/2", collectionId: "1/2" },
        options
      ),
    sent: "DELETE /library/sections/1%2F2/collection/1%2F2"
  },
  {
    id: "librarySectionGetCommon",
    run: async (options) =>
      plexkit.getCommonFields(
        {
          sectionId: "1/2",
          type: 3,
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/common?year%3E%3E=2000&unwatched=1&genre=1%2C2&type=3",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "librarySectionGetComposite",
    run: async (options) =>
      plexkit.openSectionImage(
        {
          sectionId: "1/2",
          updatedAt: 7,
          filters: { "year>>": 2000 },
          composite: { rows: 1, cols: 3, repeat: false }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/composite/7?year%3E%3E=2000&rows=1&cols=3&repeat=0"
  },
  {
    id: "librarySectionGetComputePath",
    run: async (options) =>
      plexkit.getTrackPath(
        {
          sectionId: "1/2",
          startID: "1/2",
          endID: "1/2",
          count: 3,
          maxDistance: 0.5
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/computePath?startID=1%2F2&endID=1%2F2&count=3&maxDistance=0.5",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "librarySectionPutEmptyTrash",
    run: async (options) =>
      plexkit.emptySectionTrash({ sectionId: "1/2" }, options),
    sent: "PUT /library/sections/1%2F2/emptyTrash"
  },
  {
    id: "librarySectionGetAudioLayouts",
    run: async (options) =>
      plexkit.getAudioLayouts(
        {
          sectionId: "1/2",
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/audioLayout?year%3E%3E=2000&unwatched=1&genre=1%2C2",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "librarySectionGetVideoCodecs",
    run: async (options) =>
      plexkit.getVideoCodecs(
        {
          sectionId: "1/2",
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/videoCodec?year%3E%3E=2000&unwatched=1&genre=1%2C2",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "librarySectionGetAudioCodecs",
    run: async (options) =>
      plexkit.getAudioCodecs(
        {
          sectionId: "1/2",
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/audioCodec?year%3E%3E=2000&unwatched=1&genre=1%2C2",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "librarySectionGetSubtitleCodecs",
    run: async (options) =>
      plexkit.getSubtitleCodecs(
        {
          sectionId: "1/2",
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/subtitleCodec?year%3E%3E=2000&unwatched=1&genre=1%2C2",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "librarySectionGetAudioLanguages",
    run: async (options) =>
      plexkit.getAudioLanguages(
        {
          sectionId: "1/2",
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/audioLanguage?year%3E%3E=2000&unwatched=1&genre=1%2C2",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "librarySectionGetSubtitleLanguages",
    run: async (options) =>
      plexkit.getSubtitleLanguages(
        {
          sectionId: "1/2",
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/subtitleLanguage?year%3E%3E=2000&unwatched=1&genre=1%2C2",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "librarySectionGetFilters",
    run: async (options) =>
      plexkit.getSectionFilters({ sectionId: "1/2" }, options),
    sent: "GET /library/sections/1%2F2/filters",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "librarySectionGetFirstCharaters",
    run: async (options) =>
      plexkit.getFirstCharacters(
        {
          sectionId: "1/2",
          type: 3,
          sort: 3,
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] }
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/firstCharacters?year%3E%3E=2000&unwatched=1&genre=1%2C2&type=3&sort=3",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "librarySectionDeleteIndexes",
    run: async (options) =>
      plexkit.deleteSectionPreviews({ sectionId: "1/2" }, options),
    sent: "DELETE /library/sections/1%2F2/indexes"
  },
  {
    id: "librarySectionDeleteIntros",
    run: async (options) =>
      plexkit.deleteSectionIntros({ sectionId: "1/2" }, options),
    sent: "DELETE /library/sections/1%2F2/intros"
  },
  {
    id: "librarySectionGetLocations",
    run: async (options) =>
      plexkit.getSectionFolders({ sectionId: "1/2" }, options),
    sent: "GET /library/sections/1%2F2/location",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "librarySectionGetNearest",
    run: async (options) =>
      plexkit.getTracksLike(
        {
          sectionId: "1/2",
          values: [1, 2.5],
          type: 3,
          limit: 3,
          maxDistance: 0.5
        },
        options
      ),
    sent: "GET /library/sections/1%2F2/nearest?values=1%2C2.5&type=3&limit=3&maxDistance=0.5",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "librarySectionGetMoment",
    run: async (options) =>
      plexkit.getSectionMoments({ sectionId: "1/2" }, options),
    sent: "GET /library/sections/1%2F2/moment",
    answer: plexkit.artworksSchema
  },
  {
    id: "librarySectionGetPrefs",
    run: async (options) =>
      plexkit.getSectionPreferences(
        { sectionId: "1/2", agent: "1/2" },
        options
      ),
    sent: "GET /library/sections/1%2F2/prefs?agent=1%2F2",
    answer: plexkit.preferencesSchema
  },
  {
    id: "librarySectionPutPrefs",
    run: async (options) =>
      plexkit.setSectionPreferences(
        { sectionId: "1/2", prefs: { "a b": "c&d", on: true } },
        options
      ),
    sent: "PUT /library/sections/1%2F2/prefs?a+b=c%26d&on=1"
  },
  {
    id: "librarySectionPostRefresh",
    run: async (options) =>
      plexkit.refreshSection(
        { sectionId: "1/2", force: true, path: "1/2" },
        options
      ),
    sent: "POST /library/sections/1%2F2/refresh?force=1&path=1%2F2"
  },
  {
    id: "librarySectionDeleteRefresh",
    run: async (options) =>
      plexkit.stopRefreshingSection({ sectionId: "1/2" }, options),
    sent: "DELETE /library/sections/1%2F2/refresh"
  },
  {
    id: "librarySectionGetSorts",
    run: async (options) =>
      plexkit.getSectionSorts({ sectionId: "1/2" }, options),
    sent: "GET /library/sections/1%2F2/sorts",
    answer: plexkit.libraryDirectoriesSchema
  },
  {
    id: "libraryGetStreamsStream",
    run: async (options) =>
      plexkit.openStream(
        {
          key: "/library/streams/7",
          format: "srt",
          encoding: "utf-8",
          autoAdjustSubtitle: true
        },
        options
      ),
    sent: "GET /library/streams/7?format=srt&encoding=utf-8&autoAdjustSubtitle=1"
  },
  {
    id: "libraryPutStreamsStream",
    run: async (options) =>
      plexkit.setStreamOffset({ streamId: 7, offset: 3 }, options),
    sent: "PUT /library/streams/7?offset=3"
  },
  {
    id: "libraryDeleteStreamsStream",
    run: async (options) => plexkit.deleteStream({ streamId: 7 }, options),
    sent: "DELETE /library/streams/7"
  },
  {
    id: "libraryGetStreamsStreamLoudness",
    run: async (options) =>
      plexkit.getLoudness({ streamId: 7, subsample: 3 }, options),
    sent: "GET /library/streams/7/loudness?subsample=3"
  },
  {
    id: "libraryGetStreamsStreamLevels",
    run: async (options) =>
      plexkit.getLevels({ streamId: 7, subsample: 3 }, options),
    sent: "GET /library/streams/7/levels?subsample=3",
    answer: plexkit.levelsSchema
  },
  {
    id: "libraryGetTags",
    run: async (options) => plexkit.getTags({ type: 3 }, options),
    sent: "GET /library/tags?type=3",
    answer: plexkit.libraryTagsSchema
  },
  {
    id: "livetvDvrGetSlash",
    run: async (options) => plexkit.getDvrs(options),
    sent: "GET /livetv/dvrs",
    answer: plexkit.dvrsSchema
  },
  {
    id: "livetvDvrPostSlash",
    run: async (options) =>
      plexkit.createDvr(
        { lineup: "1/2", device: ["D:\\a, b", "/c"], language: "1/2" },
        options
      ),
    sent: "POST /livetv/dvrs?lineup=1%2F2&language=1%2F2&device%5B%5D=D%3A%5Ca%2C+b&device%5B%5D=%2Fc",
    answer: plexkit.dvrsSchema
  },
  {
    id: "livetvDvrGetDVR",
    run: async (options) => plexkit.getDvr({ dvrId: "1/2" }, options),
    sent: "GET /livetv/dvrs/1%2F2",
    answer: plexkit.dvrsSchema
  },
  {
    id: "livetvDvrDeleteDVR",
    run: async (options) => plexkit.deleteDvr({ dvrId: "1/2" }, options),
    sent: "DELETE /livetv/dvrs/1%2F2"
  },
  {
    id: "livetvDvrPostChannelsChannelTune",
    run: async (options) =>
      plexkit.tuneChannel(
        { dvrId: "1/2", channel: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "POST /livetv/dvrs/1%2F2/channels/1%2F2/tune",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "livetvDvrPutDvrDevice",
    run: async (options) =>
      plexkit.addDvrTuner({ dvrId: "1/2", deviceId: "1/2" }, options),
    sent: "PUT /livetv/dvrs/1%2F2/devices/1%2F2",
    answer: plexkit.dvrsSchema
  },
  {
    id: "livetvDvrDeleteDvrDevice",
    run: async (options) =>
      plexkit.removeDvrTuner({ dvrId: "1/2", deviceId: "1/2" }, options),
    sent: "DELETE /livetv/dvrs/1%2F2/devices/1%2F2",
    answer: plexkit.dvrsSchema
  },
  {
    id: "livetvDvrPutLineup",
    run: async (options) =>
      plexkit.addDvrLineup({ dvrId: "1/2", lineup: "1/2" }, options),
    sent: "PUT /livetv/dvrs/1%2F2/lineups?lineup=1%2F2",
    answer: plexkit.dvrsSchema
  },
  {
    id: "livetvDvrDeleteLineup",
    run: async (options) =>
      plexkit.removeDvrLineup({ dvrId: "1/2", lineup: "1/2" }, options),
    sent: "DELETE /livetv/dvrs/1%2F2/lineups?lineup=1%2F2",
    answer: plexkit.dvrsSchema
  },
  {
    id: "livetvDvrPutPrefs",
    run: async (options) =>
      plexkit.setDvrPreferences(
        { dvrId: "1/2", prefs: { "a b": "c&d", on: true } },
        options
      ),
    sent: "PUT /livetv/dvrs/1%2F2/prefs?a+b=c%26d&on=1",
    answer: plexkit.dvrsSchema
  },
  {
    id: "livetvDvrPostReloadGuide",
    run: async (options) => plexkit.reloadGuide({ dvrId: "1/2" }, options),
    sent: "POST /livetv/dvrs/1%2F2/reloadGuide"
  },
  {
    id: "livetvDvrDeleteReloadGuide",
    run: async (options) =>
      plexkit.stopReloadingGuide({ dvrId: "1/2" }, options),
    sent: "DELETE /livetv/dvrs/1%2F2/reloadGuide"
  },
  {
    id: "livetvEpgGetChannelmap",
    run: async (options) =>
      plexkit.getBestChannelMap(
        { device: "1/2", lineup: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /livetv/epg/channelmap?device=1%2F2&lineup=1%2F2",
    answer: plexkit.channelMappingsSchema
  },
  {
    id: "livetvEpgGetChannels",
    run: async (options) =>
      plexkit.getLineupChannels(
        { lineup: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /livetv/epg/channels?lineup=1%2F2",
    answer: plexkit.channelsSchema
  },
  {
    id: "livetvEpgGetCountries",
    run: async (options) =>
      plexkit.getEpgCountries({ page: { start: 20, size: 10 } }, options),
    sent: "GET /livetv/epg/countries",
    answer: plexkit.epgCountriesSchema
  },
  {
    id: "livetvEpgGetCountriesCountryLineups",
    run: async (options) =>
      plexkit.getCountryLineups(
        { country: "1/2", epgId: "1/2", postalCode: "1/2" },
        options
      ),
    sent: "GET /livetv/epg/countries/1%2F2/1%2F2/lineups?postalCode=1%2F2",
    answer: plexkit.lineupsSchema
  },
  {
    id: "livetvEpgGetCountriesCountryRegions",
    run: async (options) =>
      plexkit.getEpgRegions(
        { country: "1/2", epgId: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /livetv/epg/countries/1%2F2/1%2F2/regions",
    answer: plexkit.epgRegionsSchema
  },
  {
    id: "livetvEpgGetCountriesCountryRegionsRegionLineups",
    run: async (options) =>
      plexkit.getRegionLineups(
        {
          country: "1/2",
          epgId: "1/2",
          region: "1/2",
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /livetv/epg/countries/1%2F2/1%2F2/regions/1%2F2/lineups",
    answer: plexkit.lineupsSchema
  },
  {
    id: "livetvEpgGetLanguages",
    run: async (options) =>
      plexkit.getEpgLanguages({ page: { start: 20, size: 10 } }, options),
    sent: "GET /livetv/epg/languages",
    answer: plexkit.epgLanguagesSchema
  },
  {
    id: "livetvEpgGetLineup",
    run: async (options) =>
      plexkit.findBestLineup({ device: "1/2", lineupGroup: "1/2" }, options),
    sent: "GET /livetv/epg/lineup?device=1%2F2&lineupGroup=1%2F2"
  },
  {
    id: "livetvEpgGetLineupchannels",
    run: async (options) =>
      plexkit.getChannelsOfLineups({ lineup: ["D:\\a, b", "/c"] }, options),
    sent: "GET /livetv/epg/lineupchannels?lineup=D%3A%5Ca%2C+b&lineup=%2Fc",
    answer: plexkit.lineupsSchema
  },
  {
    id: "livetvSessionsGetSlash",
    run: async (options) =>
      plexkit.getLiveSessions({ page: { start: 20, size: 10 } }, options),
    sent: "GET /livetv/sessions",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "livetvSessionsGetSession",
    run: async (options) =>
      plexkit.getLiveSession({ sessionId: "1/2" }, options),
    sent: "GET /livetv/sessions/1%2F2",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "livetvSessionsGetSessionConsumerIndex",
    run: async (options) =>
      plexkit.openLivePlaylist(
        { sessionId: "1/2", consumerId: "1/2" },
        options
      ),
    sent: "GET /livetv/sessions/1%2F2/1%2F2/index.m3u8"
  },
  {
    id: "livetvSessionsGetSessionConsumerSegment",
    run: async (options) =>
      plexkit.openLiveSegment(
        { sessionId: "1/2", consumerId: "1/2", segmentId: "1/2" },
        options
      ),
    sent: "GET /livetv/sessions/1%2F2/1%2F2/1%2F2"
  },
  {
    id: "logPutSlash",
    run: async (options) =>
      plexkit.writeLog({ message: "1/2", level: 1, source: "1/2" }, options),
    sent: "PUT /log?message=1%2F2&level=1&source=1%2F2"
  },
  {
    id: "logPostSlash",
    run: async (options) =>
      plexkit.writeLogLines(
        {
          lines: [
            { level: 0, source: "a & b", message: "one\ntwo" },
            { message: "three" }
          ]
        },
        options
      ),
    sent: "POST /log"
  },
  {
    id: "logPostPapertrail",
    run: async (options) =>
      plexkit.sendLogsToPapertrail({ minutes: 3 }, options),
    sent: "POST /log/networked?minutes=3"
  },
  {
    id: "mediaGrabberGetSlash",
    run: async (options) =>
      plexkit.getGrabbers(
        { protocol: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /media/grabbers?protocol=1%2F2",
    answer: plexkit.grabbersSchema
  },
  {
    id: "mediaGrabberGetDevices",
    run: async (options) =>
      plexkit.getTuners({ page: { start: 20, size: 10 } }, options),
    sent: "GET /media/grabbers/devices",
    answer: plexkit.tunersSchema
  },
  {
    id: "mediaGrabberPostDevices",
    run: async (options) =>
      plexkit.addTuner(
        { uri: "server://abc/com.plexapp.plugins.library/library/metadata/1" },
        options
      ),
    sent: "POST /media/grabbers/devices?uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1",
    answer: plexkit.tunersSchema
  },
  {
    id: "mediaGrabberPostDeviceDiscover",
    run: async (options) => plexkit.discoverTuners(options),
    sent: "POST /media/grabbers/devices/discover",
    answer: plexkit.tunersSchema
  },
  {
    id: "mediaGrabberDevicesDeviceGetSlash",
    run: async (options) => plexkit.getTuner({ deviceId: "1/2" }, options),
    sent: "GET /media/grabbers/devices/1%2F2",
    answer: plexkit.tunersSchema
  },
  {
    id: "mediaGrabberDevicesDeviceDeleteSlash",
    run: async (options) => plexkit.deleteTuner({ deviceId: "1/2" }, options),
    sent: "DELETE /media/grabbers/devices/1%2F2",
    answer: plexkit.tunerResultSchema
  },
  {
    id: "mediaGrabberDevicesDevicePutSlash",
    run: async (options) =>
      plexkit.setTunerEnabled({ deviceId: "1/2", enabled: true }, options),
    sent: "PUT /media/grabbers/devices/1%2F2?enabled=1",
    answer: plexkit.tunerResultSchema
  },
  {
    id: "mediaGrabberDevicesDevicePutChannelmap",
    run: async (options) =>
      plexkit.setTunerChannels(
        {
          deviceId: "1/2",
          channelMapping: { "a b": "c&d", on: true },
          channelMappingByKey: { "a b": "c&d", on: true },
          channelsEnabled: ["a/b", "c"]
        },
        options
      ),
    sent: "PUT /media/grabbers/devices/1%2F2/channelmap?channelMapping%5Ba+b%5D=c%26d&channelMapping%5Bon%5D=1&channelMappingByKey%5Ba+b%5D=c%26d&channelMappingByKey%5Bon%5D=1&channelsEnabled=a%2Fb%2Cc",
    answer: plexkit.tunersSchema
  },
  {
    id: "mediaGrabberDevicesDeviceGetChannels",
    run: async (options) =>
      plexkit.getTunerChannels(
        { deviceId: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /media/grabbers/devices/1%2F2/channels",
    answer: plexkit.tunerChannelsSchema
  },
  {
    id: "mediaGrabberDevicesDevicePutPrefs",
    run: async (options) =>
      plexkit.setTunerPreferences(
        { deviceId: "1/2", prefs: { "a b": "c&d", on: true } },
        options
      ),
    sent: "PUT /media/grabbers/devices/1%2F2/prefs?a+b=c%26d&on=1"
  },
  {
    id: "mediaGrabberDevicesDevicePostScan",
    run: async (options) =>
      plexkit.scanTuner({ deviceId: "1/2", source: "1/2" }, options),
    sent: "POST /media/grabbers/devices/1%2F2/scan?source=1%2F2",
    answer: plexkit.tunersSchema
  },
  {
    id: "mediaGrabberDeleteDevicesDeviceScan",
    run: async (options) =>
      plexkit.stopScanningTuner({ deviceId: "1/2" }, options),
    sent: "DELETE /media/grabbers/devices/1%2F2/scan",
    answer: plexkit.tunersSchema
  },
  {
    id: "mediaGrabberDevicesDeviceGetThumbVersion",
    run: async (options) =>
      plexkit.openTunerImage({ deviceId: "1/2", version: 7 }, options),
    sent: "GET /media/grabbers/devices/1%2F2/thumb/7"
  },
  {
    id: "mediaGrabberDeleteOperationsOperation",
    run: async (options) =>
      plexkit.cancelRecording({ operationId: "1/2" }, options),
    sent: "DELETE /media/grabbers/operations/1%2F2"
  },
  {
    id: "getMediaProviders",
    run: async (options) => plexkit.getMediaProviders(options),
    sent: "GET /media/providers",
    answer: plexkit.mediaProvidersSchema
  },
  {
    id: "postMediaProviders",
    run: async (options) =>
      plexkit.addMediaProvider({ url: "https://a.example/x?y=1&z=2" }, options),
    sent: "POST /media/providers?url=https%3A%2F%2Fa.example%2Fx%3Fy%3D1%26z%3D2"
  },
  {
    id: "postMediaProvidersRefresh",
    run: async (options) => plexkit.refreshMediaProviders(options),
    sent: "POST /media/providers/refresh"
  },
  {
    id: "deleteMediaProvider",
    run: async (options) =>
      plexkit.deleteMediaProvider({ providerId: "1/2" }, options),
    sent: "DELETE /media/providers/1%2F2"
  },
  {
    id: "getMetadataAgentProviders",
    run: async (options) =>
      plexkit.getMetadataProviders({ metadataTypes: [1, 2] }, options),
    sent: "GET /media/providers/metadata?metadataTypes=1%2C2",
    answer: plexkit.metadataProvidersSchema
  },
  {
    id: "postMetadataAgentProviders",
    run: async (options) =>
      plexkit.addMetadataProvider(
        { uri: "server://abc/com.plexapp.plugins.library/library/metadata/1" },
        options
      ),
    sent: "POST /media/providers/metadata?uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1",
    answer: plexkit.metadataProvidersSchema
  },
  {
    id: "getMetadataAgentProvider",
    run: async (options) =>
      plexkit.getMetadataProvider({ providerId: 7 }, options),
    sent: "GET /media/providers/metadata/7",
    answer: plexkit.metadataProvidersSchema
  },
  {
    id: "putMetadataAgentProvider",
    run: async (options) =>
      plexkit.updateMetadataProvider(
        {
          providerId: 7,
          uri: "server://abc/com.plexapp.plugins.library/library/metadata/1"
        },
        options
      ),
    sent: "PUT /media/providers/metadata/7?uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1",
    answer: plexkit.metadataProvidersSchema
  },
  {
    id: "deleteMetadataAgentProvider",
    run: async (options) =>
      plexkit.deleteMetadataProvider({ providerId: 7 }, options),
    sent: "DELETE /media/providers/metadata/7"
  },
  {
    id: "getMetadataAgentProviderGroups",
    run: async (options) => plexkit.getMetadataProviderGroups(options),
    sent: "GET /media/providers/metadata/group",
    answer: plexkit.metadataProviderGroupsSchema
  },
  {
    id: "postMetadataAgentProviderGroups",
    run: async (options) =>
      plexkit.createMetadataProviderGroup(
        { title: "1/2", primaryIdentifier: "1/2" },
        options
      ),
    sent: "POST /media/providers/metadata/group?title=1%2F2&primaryIdentifier=1%2F2",
    answer: plexkit.metadataProviderGroupsSchema
  },
  {
    id: "getMetadataAgentProviderGroup",
    run: async (options) =>
      plexkit.getMetadataProviderGroup({ groupId: 7 }, options),
    sent: "GET /media/providers/metadata/group/7",
    answer: plexkit.metadataProviderGroupsSchema
  },
  {
    id: "putMetadataAgentProviderGroup",
    run: async (options) =>
      plexkit.updateMetadataProviderGroup(
        { groupId: 7, title: "1/2" },
        options
      ),
    sent: "PUT /media/providers/metadata/group/7?title=1%2F2",
    answer: plexkit.metadataProviderGroupsSchema
  },
  {
    id: "deleteMetadataAgentProviderGroup",
    run: async (options) =>
      plexkit.deleteMetadataProviderGroup({ groupId: 7 }, options),
    sent: "DELETE /media/providers/metadata/group/7"
  },
  {
    id: "putMetadataAgentProviderGroupItem",
    run: async (options) =>
      plexkit.addToMetadataProviderGroup(
        { groupId: 7, providerId: 7, after: 7 },
        options
      ),
    sent: "PUT /media/providers/metadata/group/7/items/7?after=7",
    answer: plexkit.metadataProviderGroupItemsSchema
  },
  {
    id: "deleteMetadataAgentProviderGroupItem",
    run: async (options) =>
      plexkit.removeFromMetadataProviderGroup(
        { groupId: 7, providerId: 7 },
        options
      ),
    sent: "DELETE /media/providers/metadata/group/7/items/7"
  },
  {
    id: "mediaSubscriptionsGetSlash",
    run: async (options) =>
      plexkit.getSubscriptions(
        {
          includeGrabs: true,
          includeStorage: true,
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /media/subscriptions?includeGrabs=1&includeStorage=1",
    answer: plexkit.subscriptionsSchema
  },
  {
    id: "mediaSubscriptionsPostSlash",
    run: async (options) =>
      plexkit.createSubscription(
        {
          type: 3,
          targetLibrarySectionID: "1/2",
          targetSectionLocationID: 7,
          hints: { "a b": "c&d", on: true },
          prefs: { "a b": "c&d", on: true },
          params: { "a b": "c&d", on: true }
        },
        options
      ),
    sent: "POST /media/subscriptions?hints%5Ba+b%5D=c%26d&hints%5Bon%5D=1&prefs%5Ba+b%5D=c%26d&prefs%5Bon%5D=1&params%5Ba+b%5D=c%26d&params%5Bon%5D=1&type=3&targetLibrarySectionID=1%2F2&targetSectionLocationID=7",
    answer: plexkit.subscriptionsSchema
  },
  {
    id: "mediaSubscriptionsPostProcess",
    run: async (options) => plexkit.processSubscriptions(options),
    sent: "POST /media/subscriptions/process"
  },
  {
    id: "mediaSubscriptionsGetSubscription",
    run: async (options) =>
      plexkit.getSubscription(
        { subscriptionId: "1/2", includeGrabs: true, includeStorage: true },
        options
      ),
    sent: "GET /media/subscriptions/1%2F2?includeGrabs=1&includeStorage=1",
    answer: plexkit.subscriptionsSchema
  },
  {
    id: "mediaSubscriptionsDeleteSubscription",
    run: async (options) =>
      plexkit.deleteSubscription({ subscriptionId: "1/2" }, options),
    sent: "DELETE /media/subscriptions/1%2F2"
  },
  {
    id: "mediaSubscriptionsPutSubscription",
    run: async (options) =>
      plexkit.updateSubscription(
        { subscriptionId: "1/2", prefs: { "a b": "c&d", on: true } },
        options
      ),
    sent: "PUT /media/subscriptions/1%2F2?prefs%5Ba+b%5D=c%26d&prefs%5Bon%5D=1",
    answer: plexkit.subscriptionsSchema
  },
  {
    id: "mediaSubscriptionsPutSubscriptionMove",
    run: async (options) =>
      plexkit.moveSubscription(
        { subscriptionId: "1/2", after: "1/2" },
        options
      ),
    sent: "PUT /media/subscriptions/1%2F2/move?after=1%2F2",
    answer: plexkit.subscriptionsSchema
  },
  {
    id: "mediaSubscriptionsGetScheduled",
    run: async (options) =>
      plexkit.getScheduledRecordings(
        { page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /media/subscriptions/scheduled",
    answer: plexkit.grabOperationsSchema
  },
  {
    id: "mediaSubscriptionsGetTemplate",
    run: async (options) =>
      plexkit.getSubscriptionTemplate(
        { guid: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /media/subscriptions/template?guid=1%2F2",
    answer: plexkit.subscriptionTemplatesSchema
  },
  {
    id: "myPlexGetAccount",
    run: async (options) => plexkit.getServerAccount(options),
    sent: "GET /myplex/account",
    answer: plexkit.serverAccountStatusSchema
  },
  {
    id: "myPlexDeleteAccount",
    run: async (options) => plexkit.unclaimServer(options),
    sent: "DELETE /myplex/account",
    answer: plexkit.serverAccountStatusSchema
  },
  {
    id: "myPlexGetPin",
    run: async (options) => plexkit.createClaimPin(options),
    sent: "POST /myplex/pin",
    answer: plexkit.claimPinSchema
  },
  {
    id: "myPlexRefreshFeatures",
    run: async (options) => plexkit.refreshServerFeatures(options),
    sent: "PUT /myplex/refreshFeatures"
  },
  {
    id: "myPlexRefreshReachability",
    run: async (options) => plexkit.refreshReachability(options),
    sent: "PUT /myplex/refreshReachability"
  },
  {
    id: "imageTranscode",
    run: async (options) =>
      plexkit.openTranscodedImage(
        {
          url: "https://a.example/x?y=1&z=2",
          width: 3,
          height: 3,
          minSize: true,
          upscale: true,
          format: "jpg",
          quality: 3,
          background: "1/2",
          rotate: true,
          blur: 3,
          saturation: 3,
          opacity: 3,
          blendColor: "1/2",
          chromaSubsampling: 3
        },
        options
      ),
    sent: "GET /photo/:/transcode?url=https%3A%2F%2Fa.example%2Fx%3Fy%3D1%26z%3D2&width=3&height=3&minSize=1&upscale=1&format=jpg&quality=3&background=1%2F2&rotate=1&blur=3&saturation=3&opacity=3&blendColor=1%2F2&chromaSubsampling=3"
  },
  {
    id: "playlistGetSlash",
    run: async (options) =>
      plexkit.getPlaylists(
        {
          playlistType: "audio",
          smart: true,
          filters: { "year>>": 2000, unwatched: true, genre: [1, 2] },
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /playlists?year%3E%3E=2000&unwatched=1&genre=1%2C2&playlistType=audio&smart=1",
    answer: plexkit.playlistsSchema
  },
  {
    id: "playlistPostSlash",
    run: async (options) =>
      plexkit.createPlaylist(
        {
          uri: "server://abc/com.plexapp.plugins.library/library/metadata/1",
          playQueueID: 7,
          fields: { "a b": "c&d", on: true }
        },
        options
      ),
    sent: "POST /playlists?a+b=c%26d&on=1&uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1&playQueueID=7",
    answer: plexkit.playlistsSchema
  },
  {
    id: "playlistGetPlaylist",
    run: async (options) => plexkit.getPlaylist({ playlistId: "1/2" }, options),
    sent: "GET /playlists/1%2F2",
    answer: plexkit.playlistsSchema
  },
  {
    id: "playlistDeletePlaylist",
    run: async (options) =>
      plexkit.deletePlaylist({ playlistId: "1/2" }, options),
    sent: "DELETE /playlists/1%2F2"
  },
  {
    id: "playlistPutPlaylist",
    run: async (options) =>
      plexkit.updatePlaylist(
        { playlistId: "1/2", fields: { "a b": "c&d", on: true } },
        options
      ),
    sent: "PUT /playlists/1%2F2?a+b=c%26d&on=1"
  },
  {
    id: "playlistGetItems",
    run: async (options) =>
      plexkit.getPlaylistItems(
        { playlistId: "1/2", type: [1, 2], page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /playlists/1%2F2/items?type=1%2C2",
    answer: plexkit.playlistItemsSchema
  },
  {
    id: "playlistDeleteItems",
    run: async (options) =>
      plexkit.clearPlaylist({ playlistId: "1/2" }, options),
    sent: "DELETE /playlists/1%2F2/items",
    answer: plexkit.playlistsSchema
  },
  {
    id: "playlistPutItems",
    run: async (options) =>
      plexkit.addToPlaylist(
        {
          playlistId: "1/2",
          uri: "server://abc/com.plexapp.plugins.library/library/metadata/1",
          playQueueID: 7
        },
        options
      ),
    sent: "PUT /playlists/1%2F2/items?uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1&playQueueID=7",
    answer: plexkit.playlistsSchema
  },
  {
    id: "playlistGetItemsGenerator",
    run: async (options) =>
      plexkit.getOptimizedVersion(
        { playlistId: "1/2", generatorId: 7 },
        options
      ),
    sent: "GET /playlists/1%2F2/items/7",
    answer: plexkit.optimizedVersionsSchema
  },
  {
    id: "playlistDeleteItemsGenerator",
    run: async (options) =>
      plexkit.removeFromPlaylist(
        { playlistId: "1/2", playlistItemId: 7 },
        options
      ),
    sent: "DELETE /playlists/1%2F2/items/7",
    answer: plexkit.playlistsSchema
  },
  {
    id: "playlistPutItemsGenerator",
    run: async (options) =>
      plexkit.updateOptimizedVersion(
        {
          playlistId: "1/2",
          generatorId: 7,
          Item: {
            type: 42,
            title: "a & b",
            Location: { uri: "library://a/item/b" },
            Policy: { scope: "all", unwatched: false }
          }
        },
        options
      ),
    sent: "PUT /playlists/1%2F2/items/7?Item%5Btype%5D=42&Item%5Btitle%5D=a+%26+b&Item%5BLocation%5D%5Buri%5D=library%3A%2F%2Fa%2Fitem%2Fb&Item%5BPolicy%5D%5Bscope%5D=all&Item%5BPolicy%5D%5Bunwatched%5D=0",
    answer: plexkit.playlistsSchema
  },
  {
    id: "playlistGetItemsGeneratorItems",
    run: async (options) =>
      plexkit.getOptimizedVersionItems(
        { playlistId: "1/2", generatorId: 7 },
        options
      ),
    sent: "GET /playlists/1%2F2/items/7/items",
    answer: plexkit.generatorItemsSchema
  },
  {
    id: "playlistPutItemsGeneratorReprocess",
    run: async (options) =>
      plexkit.reprocessOptimizedVersion(
        {
          playlistId: "1/2",
          generatorId: 7,
          ratingKey: "1/2",
          action: "reprocess"
        },
        options
      ),
    sent: "PUT /playlists/1%2F2/items/7/1%2F2/reprocess"
  },
  {
    id: "playlistPutItemsMove",
    run: async (options) =>
      plexkit.movePlaylistItem(
        { playlistId: "1/2", playlistItemId: 7, after: 7 },
        options
      ),
    sent: "PUT /playlists/1%2F2/items/7/move?after=7",
    answer: plexkit.playlistsSchema
  },
  {
    id: "playlistGetGenerators",
    run: async (options) =>
      plexkit.getPlaylistGenerators({ playlistId: "1/2" }, options),
    sent: "GET /playlists/1%2F2/generators",
    answer: plexkit.playlistGeneratorsSchema
  },
  {
    id: "playlistPostUpload",
    run: async (options) =>
      plexkit.importPlaylists({ path: "1/2", force: true }, options),
    sent: "POST /playlists/upload?path=1%2F2&force=1"
  },
  {
    id: "playQueuePostSlash",
    run: async (options) =>
      plexkit.createPlayQueue(
        {
          type: "audio",
          uri: "server://abc/com.plexapp.plugins.library/library/metadata/1",
          playlistID: "1/2",
          key: "1/2",
          shuffle: true,
          repeat: true,
          continuous: true,
          extrasPrefixCount: 3,
          recursive: true,
          onDeck: true
        },
        options
      ),
    sent: "POST /playQueues?type=audio&uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1&playlistID=1%2F2&key=1%2F2&shuffle=1&repeat=1&continuous=1&extrasPrefixCount=3&recursive=1&onDeck=1",
    answer: plexkit.playQueueSchema
  },
  {
    id: "playQueueQueueGetSlash",
    run: async (options) =>
      plexkit.getPlayQueue(
        {
          playQueueId: 7,
          center: "1/2",
          window: 3,
          includeBefore: true,
          includeAfter: true,
          own: true,
          owner: "1/2"
        },
        options
      ),
    sent: "GET /playQueues/7?center=1%2F2&window=3&includeBefore=1&includeAfter=1&own=1&owner=1%2F2",
    answer: plexkit.playQueueSchema
  },
  {
    id: "playQueueQueuePutSlash",
    run: async (options) =>
      plexkit.addToPlayQueue(
        {
          playQueueId: 7,
          uri: "server://abc/com.plexapp.plugins.library/library/metadata/1",
          playlistID: "1/2",
          next: true
        },
        options
      ),
    sent: "PUT /playQueues/7?uri=server%3A%2F%2Fabc%2Fcom.plexapp.plugins.library%2Flibrary%2Fmetadata%2F1&playlistID=1%2F2&next=1",
    answer: plexkit.playQueueSchema
  },
  {
    id: "playQueueQueueDeleteItems",
    run: async (options) => plexkit.clearPlayQueue({ playQueueId: 7 }, options),
    sent: "DELETE /playQueues/7/items",
    answer: plexkit.playQueueSchema
  },
  {
    id: "playQueueQueueDeleteItemsItem",
    run: async (options) =>
      plexkit.removeFromPlayQueue(
        { playQueueId: 7, playQueueItemId: 7 },
        options
      ),
    sent: "DELETE /playQueues/7/items/7",
    answer: plexkit.playQueueSchema
  },
  {
    id: "playQueueQueuePutItemsMove",
    run: async (options) =>
      plexkit.movePlayQueueItem(
        { playQueueId: 7, playQueueItemId: 7, after: 7 },
        options
      ),
    sent: "PUT /playQueues/7/items/7/move?after=7",
    answer: plexkit.playQueueSchema
  },
  {
    id: "playQueuePlayQueueReset",
    run: async (options) => plexkit.resetPlayQueue({ playQueueId: 7 }, options),
    sent: "PUT /playQueues/7/reset",
    answer: plexkit.playQueueSchema
  },
  {
    id: "playQueueQueuePutItemsShuffle",
    run: async (options) =>
      plexkit.shufflePlayQueue({ playQueueId: 7 }, options),
    sent: "PUT /playQueues/7/shuffle",
    answer: plexkit.playQueueSchema
  },
  {
    id: "playQueueQueuePutItemsUnshuffle",
    run: async (options) =>
      plexkit.unshufflePlayQueue({ playQueueId: 7 }, options),
    sent: "PUT /playQueues/7/unshuffle",
    answer: plexkit.playQueueSchema
  },
  {
    id: "securityGetResources",
    run: async (options) =>
      plexkit.getSourceConnections({ source: "1/2", refresh: true }, options),
    sent: "GET /security/resources?source=1%2F2&refresh=1",
    answer: plexkit.sourceConnectionsSchema
  },
  {
    id: "securityPostToken",
    run: async (options) => plexkit.createTransientToken(options),
    sent: "POST /security/token?type=delegation&scope=all",
    answer: plexkit.transientTokenSchema
  },
  {
    id: "ultraBlurGetColors",
    run: async (options) =>
      plexkit.getUltraBlurColors(
        { url: "https://a.example/x?y=1&z=2" },
        options
      ),
    sent: "GET /services/ultrablur/colors?url=https%3A%2F%2Fa.example%2Fx%3Fy%3D1%26z%3D2",
    answer: plexkit.ultraBlurColorsSchema
  },
  {
    id: "ultraBlurGetImage",
    run: async (options) =>
      plexkit.openUltraBlurImage(
        {
          topLeft: "1/2",
          topRight: "1/2",
          bottomRight: "1/2",
          bottomLeft: "1/2",
          width: 3,
          height: 3,
          noise: true
        },
        options
      ),
    sent: "GET /services/ultrablur/image?topLeft=1%2F2&topRight=1%2F2&bottomRight=1%2F2&bottomLeft=1%2F2&width=3&height=3&noise=1"
  },
  {
    id: "statusGetSlash",
    run: async (options) =>
      plexkit.getPlaybackSessions({ page: { start: 20, size: 10 } }, options),
    sent: "GET /status/sessions",
    answer: plexkit.playbackSessionsSchema
  },
  {
    id: "statusGetBackground",
    run: async (options) => plexkit.getBackgroundTasks(options),
    sent: "GET /status/sessions/background",
    answer: plexkit.backgroundTasksSchema
  },
  {
    id: "statusGetHistoryAll",
    run: async (options) =>
      plexkit.getHistory(
        {
          accountID: 7,
          viewedSince: 1700000000,
          librarySectionID: "5",
          metadataItemID: "6",
          sort: ["viewedAt:desc", "accountID"],
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /status/sessions/history/all?accountID=7&librarySectionID=5&metadataItemID=6&sort=viewedAt%3Adesc%2CaccountID&viewedAt%3E=1700000000",
    answer: plexkit.historySchema
  },
  {
    id: "statusGetHistory",
    run: async (options) =>
      plexkit.getHistoryItem({ historyId: "1/2" }, options),
    sent: "GET /status/sessions/history/1%2F2",
    answer: plexkit.historySchema
  },
  {
    id: "statusDeleteHistory",
    run: async (options) =>
      plexkit.deleteHistoryItem({ historyId: "1/2" }, options),
    sent: "DELETE /status/sessions/history/1%2F2"
  },
  {
    id: "statusPostTerminate",
    run: async (options) =>
      plexkit.terminateSession({ sessionId: "1/2", reason: "1/2" }, options),
    sent: "POST /status/sessions/terminate?sessionId=1%2F2&reason=1%2F2"
  },
  {
    id: "mediaProviderEpgChannels",
    run: async (options) =>
      plexkit.getGuideChannels(
        {
          identifier: "cloud",
          deviceId: "1/2",
          genre: "1/2",
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /tv.plex.providers.epg.cloud:1%2F2/lineups/dvr/channels?genre=1%2F2",
    answer: plexkit.channelsSchema
  },
  {
    id: "mediaProviderEpgGrid",
    run: async (options) =>
      plexkit.getGuide(
        {
          identifier: "cloud",
          deviceId: "1/2",
          channelGridKey: "1/2",
          date: "1/2",
          page: { start: 20, size: 10 }
        },
        options
      ),
    sent: "GET /tv.plex.providers.epg.cloud:1%2F2/grid?channelGridKey=1%2F2&date=1%2F2",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "mediaProviderEpgWatchnow",
    run: async (options) =>
      plexkit.getWatchNow(
        { identifier: "cloud", deviceId: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /tv.plex.providers.epg.cloud:1%2F2/watchnow",
    answer: plexkit.watchNowSchema
  },
  {
    id: "mediaProviderEpgWatchnowAll",
    run: async (options) =>
      plexkit.getNowAiring(
        { identifier: "cloud", deviceId: "1/2", page: { start: 20, size: 10 } },
        options
      ),
    sent: "GET /tv.plex.providers.epg.cloud:1%2F2/watchnow/all",
    answer: plexkit.metadataItemsSchema
  },
  {
    id: "transcodeDecision",
    run: async (options) =>
      plexkit.getTranscodeDecision(
        {
          transcodeType: "video",
          transcodeSessionId: "abc",
          path: "/library/metadata/1",
          directPlay: true,
          directStream: false,
          protocol: "hls",
          sessionIdentifier: "tab-1",
          clientProfileName: "Generic",
          clientProfileExtra: "add-limitation(a=b)",
          model: "X",
          platformVersion: "1"
        },
        options
      ),
    sent: "GET /video/:/transcode/universal/decision?transcodeSessionId=abc&path=%2Flibrary%2Fmetadata%2F1&directPlay=1&directStream=0&protocol=hls",
    answer: plexkit.transcodeDecisionSchema
  },
  {
    id: "transcodeFallback",
    run: async (options) =>
      plexkit.triggerTranscodeFallback(
        { transcodeType: "video", transcodeSessionId: "1/2" },
        options
      ),
    sent: "POST /video/:/transcode/universal/fallback?transcodeSessionId=1%2F2"
  },
  {
    id: "transcodeStart",
    run: async (options) =>
      plexkit.openTranscode(
        {
          transcodeType: "music",
          extension: "m3u8",
          transcodeSessionId: "abc",
          path: "/library/metadata/1",
          protocol: "hls",
          musicBitrate: 320
        },
        options
      ),
    sent: "GET /music/:/transcode/universal/start.m3u8?transcodeSessionId=abc&path=%2Flibrary%2Fmetadata%2F1&protocol=hls&musicBitrate=320"
  },
  {
    id: "transcodeSubtitles",
    run: async (options) =>
      plexkit.openTranscodedSubtitles(
        {
          transcodeType: "subtitles",
          transcodeSessionId: "abc",
          path: "/library/metadata/1",
          subtitles: "sidecar"
        },
        options
      ),
    sent: "GET /subtitles/:/transcode/universal/subtitles?transcodeSessionId=abc&path=%2Flibrary%2Fmetadata%2F1&subtitles=sidecar"
  },
  {
    id: "updaterGetStatus",
    run: async (options) => plexkit.getUpdateStatus(options),
    sent: "GET /updater/status",
    answer: plexkit.updateStatusSchema
  },
  {
    id: "updaterPutCheck",
    run: async (options) =>
      plexkit.checkForUpdates({ download: true }, options),
    sent: "PUT /updater/check?download=1"
  },
  {
    id: "updaterPutApply",
    run: async (options) =>
      plexkit.applyUpdates({ tonight: true, skip: true }, options),
    sent: "PUT /updater/apply?tonight=1&skip=1"
  }
];
