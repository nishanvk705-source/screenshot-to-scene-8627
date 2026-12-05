# Track music on phones

Use the site's built-in visitor analytics (no extra service or account). Events appear in Analytics for the published site; browser type and device already come with every visit, so no personal data is sent.

## Events

| Event | When it fires | Details sent |
|---|---|---|
| project.music_start_attempted | Every time the site tries to start the song (envelope tap, music button, retry tap) | trigger: envelope / button / retry_tap |
| project.music_playback_failed | The phone blocks or cannot play the song | trigger, reason: blocked / unsupported / network / other |
| project.music_toggled | Guest taps the music button | state: on / off |
| project.invitation_opened | Guest taps the envelope (this counts your goal: guests who open the invitation) | none |

Successful starts are counted as attempts minus failures, so no extra event is needed.

## Technical details

- All calls go in `src/components/wedding/invitation.tsx`: `playMusic(trigger)` gets a trigger argument; attempt fires before `audio.play()`, failure in its `.catch` mapping `NotAllowedError`→blocked, `NotSupportedError`→unsupported, `MEDIA_ERR_NETWORK`→network; toggle fires in `toggleMusic`; opened fires in `openInvitation`.
- Use `window.__lovableEvents?.track?.(...)` inline; the global is already typed in `src/lib/lovable-error-reporting.ts`.
- Register the four events in `.lovable/events.json` and run the schema check.
- Events only arrive from the published site after republishing; local tests don't send them.
