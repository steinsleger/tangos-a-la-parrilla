import { useEffect, useState, type MouseEvent } from 'react'
import { creditParts } from './credits.ts'
import { ExportMenu } from './ExportMenu.tsx'
import { KeySelect } from './KeySelect.tsx'
import { chosenKey, keyOptions, originalKey } from './keys.ts'
import type { Lyrics } from './lyrics.ts'
import { rememberedKey, rememberKey } from './rememberedKeys.ts'
import { anchorFromUrl, keyFromUrl, songUrl } from './route.ts'
import { SCORES_SOURCE, SITE_NAME, songTitle } from './seo.ts'
import { SheetMusic } from './SheetMusic.tsx'
import type { Song } from './songs.ts'
import { personOnTodoTango, songOnTodoTango } from './todotango.ts'

function People({ credit }: { credit: string }) {
  return creditParts(credit).map((part, index) => {
    const url = personOnTodoTango(part)
    return url ? (
      <a key={index} href={url} target="_blank" rel="noreferrer">
        {part}
      </a>
    ) : (
      part
    )
  })
}

function SongCredits({ song }: { song: Song }) {
  const url = songOnTodoTango(song.slug)

  return (
    <p className="song-credits">
      {song.author && (
        <span>
          Autor: <People credit={song.author} />
        </span>
      )}
      {song.lyricist && (
        <span>
          Letra: <People credit={song.lyricist} />
        </span>
      )}
      {url && (
        <a className="todotango-link" href={url} target="_blank" rel="noreferrer">
          Ver en Todo Tango
        </a>
      )}
    </p>
  )
}

function GardelNote() {
  return (
    <p className="score-note">
      * Notas según la versión de Carlos Gardel de 1927. En la parte A, la melodía que cantaba Gardel es distinta de la que se
      muestra aquí: puede consultarla en el{' '}
      <a href={SCORES_SOURCE.url} target="_blank" rel="noreferrer">
        {SCORES_SOURCE.name}
      </a>
      , de {SCORES_SOURCE.author}.
    </p>
  )
}

const LYRICS_ID = 'letra'

// Replacing the history entry keeps Back on the index, as key changes do.
function showLyrics(event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  location.replace(`#${LYRICS_ID}`)
}

function SongLyrics({ lyrics }: { lyrics: Lyrics }) {
  return (
    <section className="lyrics" id={LYRICS_ID} aria-labelledby={`${LYRICS_ID}-titulo`}>
      <h2 id={`${LYRICS_ID}-titulo`}>Letra</h2>
      <div className="lyrics-text">
        {lyrics.map((verses, stanza) => (
          <p key={stanza}>
            {/* The newline keeps verses apart where CSS doesn't apply, such as reader modes. */}
            {verses.map((verse, index) => (
              <span key={index}>{`${verse}\n`}</span>
            ))}
          </p>
        ))}
      </div>
    </section>
  )
}

interface SongPageProps {
  song: Song
  lyrics?: Lyrics
}

export function SongPage({ song, lyrics }: SongPageProps) {
  const options = keyOptions(song.fifths, song.mode)
  const [keyName, setKeyName] = useState(originalKey(options).name)
  const selected = options.find((option) => option.name === keyName)!

  function showKey(name?: string) {
    if (name) setKeyName(name)
    history.replaceState(null, '', songUrl(song.slug, name) + anchorFromUrl(location.href))
  }

  function selectKey(name: string) {
    rememberKey(song.slug, name)
    showKey(name)
  }

  useEffect(() => {
    showKey(chosenKey(options, keyFromUrl(location.href), rememberedKey(song.slug))?.name)
  }, [song])

  useEffect(() => {
    document.title = songTitle(song, selected.name, Boolean(lyrics))
  }, [song, selected.name, lyrics])

  return (
    <main className="page page-wide">
      <a className="back-link" href="/">
        {SITE_NAME}: índice alfabético
      </a>
      <header className="song-header">
        <div>
          <h1>{song.title}</h1>
          <SongCredits song={song} />
        </div>
        <div className="song-actions">
          {lyrics && (
            <a className="action-button" href={`#${LYRICS_ID}`} onClick={showLyrics}>
              Letra
            </a>
          )}
          <ExportMenu slug={song.slug} keyOption={selected} />
          <KeySelect options={options} selected={selected.name} onChange={selectKey} />
        </div>
      </header>
      <SheetMusic slug={song.slug} semitones={selected.semitones} />
      {song.slug === 'la-cumparsita-si-supieras' && <GardelNote />}
      {lyrics && <SongLyrics lyrics={lyrics} />}
    </main>
  )
}
