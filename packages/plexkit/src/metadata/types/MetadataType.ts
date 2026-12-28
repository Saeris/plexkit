/** The kinds of items, by the number that Plex has for each in a query. */
export const MetadataType = {
  movie: 1,
  show: 2,
  season: 3,
  episode: 4,
  trailer: 5,
  person: 7,
  artist: 8,
  album: 9,
  track: 10,
  clip: 12,
  photo: 13,
  photoalbum: 14,
  playlist: 15,
  playlistfolder: 16,
  collection: 18
} as const;
