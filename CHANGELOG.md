# Changelog

All notable changes to this project are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.3.0] - 2026-12-28

### Added

- Consent for Google Analytics in the European Economic Area, the United Kingdom and Switzerland. A notice with two equal buttons asks once, and nothing from Google loads until the visitor accepts. The choice lasts 180 days and can be changed with one click in the footer. Everywhere else there is no notice.
- A privacy page at `/privacidad/`, linked from the footer.

### Changed

- Google Tag Manager is loaded by `src/googleAnalytics.ts` instead of `index.html`. Its cookies last 180 days, and advertising storage is denied for every visitor.
- Visitors who need to give consent and haven't lose the Google Analytics cookies that earlier versions set.

## [1.2.2] - 2026-12-28

### Added

- Google Tag Manager tag on every page.

### Changed

- OpenSheetMusicDisplay 3.0.0 replaces 2.2.1. Notes, chords and measures per system stay the same in all 428 songs, but the vertical spacing changes slightly. In six PDF exports the last system of the first page moves to the second: `Esta noche me emborracho`, `Pobre flor (primera ilusión)`, `Shusheta`, `Un lado y otro`, `Yo no sé qué me han hecho tus ojos` and `Yo te bendigo`.

### Fixed

- The repeat ending of `Un patio` showed only "1" instead of "1, 2, 3".

### Security

- Vite 8.3.8 fixes GHSA-p4f5-76q4-ffq7, which affected the development server and not the published site.
- `gl`, an optional OpenSheetMusicDisplay dependency that the site never loaded, is no longer installed. It brought in a vulnerable `tar`.

## [1.2.1] - 2026-12-19

### Added

- A note below the score of `La cumparsita` that explains its asterisks, which mark the notes that follow Carlos Gardel's 1927 version, and links to Cancionero del Tango for the different melody he sang in part A.

### Changed

- The "Novedades" button is no longer shown at the top of the index, where an old update date stood out. It stays in the footer.

### Fixed

- `La cumparsita` showed a second staff without lines above the score. Only the staff with the instrumental theme and the chords remains.

## [1.2.0] - 2026-11-17

### Added

- Lyrics on every song page, below the score, in two columns on wide screens and one on phones. 37 come from the page text of the newer source files, and the other 391 were transcribed from the PDF of Cancionero del Tango into `lyrics/`. Each page carries only its own lyrics, inline, so hydration never waits for them and the index downloads none.
- A "Letra" button next to "Exportar" that jumps to the lyrics.
- Song titles and descriptions mention the lyrics, and the structured data includes their text as `MusicComposition.lyrics`.

### Changed

- The PDF export adds the lyrics on a page of their own after the score.
- The index title and description mention chords and lyrics.

### Known issues

- `Milonguera de ley` is still left out until its key signature is fixed in the source.

## [1.1.0] - 2026-11-15

### Added

- 37 new songs, mostly by contemporary authors, exported directly from Sibelius as UTF-8 MusicXML.
- `Afiches`, `Gricel` and `Siempre se vuelve a Buenos Aires`, re-exported as MusicXML, which were missing from 1.0.0.
- XML export of every song in the selected key, for notation programs such as MuseScore or Sibelius.
- A "Novedades" page at `/novedades/` with the release history in Spanish, linked from the index and the footer by a button that shows the date of the last update. It has its own title, description, structured data and sitemap entry, and the sitemap now gives the date of the last update for the index and this page.

### Changed

- The "Exportar PDF" button is now an "Exportar" menu with PDF and XML.

### Fixed

- Chord symbols typed as text in any notation, including Sibelius' Opus Chords glyphs, are converted into real chords that transpose. The build fails if a chord font text can't be read.
- Lyrics, credits and instrument names that the new source files carry as page text are no longer drawn over the score.
- Thirteen new songs declared a major key while being in the relative minor, so their original key was named wrong.
- Spelling of the new titles, credits, notes and lyrics. Credits follow Todo Tango wherever the work is listed there.

### Known issues

- `Milonguera de ley` is left out until its key signature is fixed in the source: it is written with two sharps but is in E minor.

## [1.0.0] - 2026-11-06

First public release, by Adrián Steinsleger, developed with Claude Opus 5.5. The initial set of scores comes from the project Cancionero del Tango by Hugo Satorre.

### Added

- Index of 388 songs with search by title, author or lyricist.
- Lead sheets rendered with OpenSheetMusicDisplay, sized to the screen.
- Transposition to any of the 12 keys, with a selector that marks the original and the selected key.
- The selected key is part of the URL, and links with a key open directly in that key.
- The last key chosen for each song is remembered in the browser.
- PDF export from every song page.
- Prerendered pages with real URLs, plus titles, descriptions, canonical URLs, social previews, structured data, a sitemap and robots.txt.
- Spanish and English descriptions in the structured data.
- Links to Todo Tango for songs, composers and lyricists.
- Feedback link for bugs and improvements.
- Author and license credits.

### Fixed

- Spanish spelling in titles, credits and score notes, mainly missing accents.
- Chord symbols that Sibelius exported as plain text, which could not be transposed.
- Two titles that were wrong in the source files.
- Author and lyricist credits now follow Todo Tango, which prevails over the source files.

### Known issues

- `Afiches`, `Gricel` and `Siempre se vuelve a Buenos Aires` are missing because their files are binary Sibelius files.

[Unreleased]: https://github.com/steinsleger/tangos-a-la-parrilla/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/steinsleger/tangos-a-la-parrilla/releases/tag/v1.3.0
[1.2.2]: https://github.com/steinsleger/tangos-a-la-parrilla/releases/tag/v1.2.2
[1.2.1]: https://github.com/steinsleger/tangos-a-la-parrilla/releases/tag/v1.2.1
[1.2.0]: https://github.com/steinsleger/tangos-a-la-parrilla/releases/tag/v1.2.0
[1.1.0]: https://github.com/steinsleger/tangos-a-la-parrilla/releases/tag/v1.1.0
[1.0.0]: https://github.com/steinsleger/tangos-a-la-parrilla/releases/tag/v1.0.0
