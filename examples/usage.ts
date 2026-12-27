/**
 * Example usage of PlexKit
 * 
 * This file demonstrates how to use the PlexKit library to interact
 * with a Plex Media Server.
 */

import { PlexClient } from '@plexkit/client';

// Initialize the client with your Plex token and server URL
const client = new PlexClient(
  'your-plex-token-here',
  'http://localhost:32400'
);

async function main() {
  try {
    // ===== Library Management =====
    console.log('Getting library sections...');
    const sections = await client.library.getSections();
    console.log(`Found ${sections.MediaContainer.size} sections`);

    // Get the first movie library
    const movieSection = sections.MediaContainer.Directory?.find(
      (section) => section.type === 'movie'
    );

    if (movieSection) {
      console.log(`\nMovie library: ${movieSection.title}`);

      // ===== Movies =====
      const movies = await client.movie.getAll({
        sectionId: movieSection.key,
        limit: 5,
      });

      console.log(`\nRecent movies:`);
      movies.MediaContainer.Metadata?.forEach((movie) => {
        console.log(`- ${movie.title} (${movie.year})`);
      });

      // Get details of the first movie
      if (movies.MediaContainer.Metadata?.[0]) {
        const firstMovie = movies.MediaContainer.Metadata[0];
        const movieDetails = await client.movie.get({
          ratingKey: firstMovie.ratingKey,
        });

        console.log(`\nMovie details:`);
        console.log(`Title: ${movieDetails.MediaContainer.Metadata?.[0]?.title}`);
        console.log(`Summary: ${movieDetails.MediaContainer.Metadata?.[0]?.summary}`);

        // Mark as watched
        // await client.movie.markWatched(firstMovie.ratingKey);

        // Rate the movie
        // await client.movie.rate(firstMovie.ratingKey, 8);
      }
    }

    // ===== TV Shows =====
    const tvSection = sections.MediaContainer.Directory?.find(
      (section) => section.type === 'show'
    );

    if (tvSection) {
      console.log(`\n\nTV library: ${tvSection.title}`);

      const shows = await client.tv.getShows({
        sectionId: tvSection.key,
        limit: 3,
      });

      console.log(`\nTV Shows:`);
      shows.MediaContainer.Metadata?.forEach((show) => {
        console.log(`- ${show.title} (${show.year})`);
      });

      // Get on deck episodes
      const onDeck = await client.tv.getOnDeck(tvSection.key);
      console.log(`\nOn Deck (Continue Watching):`);
      onDeck.MediaContainer.Metadata?.forEach((episode) => {
        console.log(
          `- ${episode.grandparentTitle} - S${episode.parentIndex}E${episode.index} - ${episode.title}`
        );
      });

      // Get seasons for first show
      if (shows.MediaContainer.Metadata?.[0]) {
        const firstShow = shows.MediaContainer.Metadata[0];
        const seasons = await client.tv.getSeasons({
          showRatingKey: firstShow.ratingKey,
        });

        console.log(`\nSeasons for "${firstShow.title}":`);
        seasons.MediaContainer.Metadata?.forEach((season) => {
          console.log(`- ${season.title}`);
        });
      }
    }

    // ===== Music =====
    const musicSection = sections.MediaContainer.Directory?.find(
      (section) => section.type === 'artist'
    );

    if (musicSection) {
      console.log(`\n\nMusic library: ${musicSection.title}`);

      const artists = await client.music.getArtists({
        sectionId: musicSection.key,
        limit: 5,
      });

      console.log(`\nArtists:`);
      artists.MediaContainer.Metadata?.forEach((artist) => {
        console.log(`- ${artist.title}`);
      });

      // Get albums for first artist
      if (artists.MediaContainer.Metadata?.[0]) {
        const firstArtist = artists.MediaContainer.Metadata[0];
        const albums = await client.music.getAlbums({
          artistRatingKey: firstArtist.ratingKey,
        });

        console.log(`\nAlbums by "${firstArtist.title}":`);
        albums.MediaContainer.Metadata?.forEach((album) => {
          console.log(`- ${album.title} (${album.year})`);
        });
      }
    }

    // ===== Playlists =====
    console.log('\n\nPlaylists:');
    const playlists = await client.playlist.getAll();

    if (playlists.MediaContainer.Metadata) {
      playlists.MediaContainer.Metadata.forEach((playlist) => {
        console.log(`- ${playlist.title} (${playlist.playlistType})`);
      });
    } else {
      console.log('No playlists found');
    }

    // Create a new playlist
    // const newPlaylist = await client.playlist.create({
    //   title: 'My Awesome Playlist',
    //   type: 'audio',
    // });
    // console.log(`\nCreated playlist: ${newPlaylist.MediaContainer.Metadata?.[0]?.title}`);

  } catch (error) {
    console.error('Error:', error);
  }
}

// Run the example
main();
