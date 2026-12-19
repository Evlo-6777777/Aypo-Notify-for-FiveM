# aypo-notify

Lightweight standalone NUI notification script for FiveM. No framework dependency, simple exports, and configurable queue limits.

## Features

- Standalone client/server exports and events
- Types: `info`, `success`, `warn`, `error`
- Queue cap (`Config.MaxVisible`) and 4 corner positions
- Optional WebAudio click/chime without external mp3 assets
- Safe text rendering (`textContent`)

## Install

1. Drop `aypo-notify` into your `resources/` folder.
2. Add `ensure aypo-notify` to `server.cfg`.
3. Adjust defaults in `config.lua` if needed.

## Usage

Client:

```lua
exports['aypo-notify']:Notify({
    title = 'Garage',
    message = 'Vehicle stored.',
    type = 'success',
    duration = 3500
})
