# GoodPuppy

## Requirements
- Node
- pnpm
- Wireguard (for staging db)

## Set up
### Server
You need a working `/apps/api/.env`. All dev servers currently use the staging db so you will have to ask the lead dev for a `.env`.

### Client
Works out of the box. You can run `pnpm i` if you really like.

## Running the application
### Server
If you want to use the staging db, make sure your VPN is running:
```
sudo wg-quick up wg0
```

Then, from `/apps/api`:
```
> pnpm run dev
```

### Client
```
> pnpm --filter mobile start
```

<!--
ReactNative/Expo for cross-platform monorepo dev
TS backend -> postgres/redis stack
Schema from pocketbase available in packages/shared/src/schema.ts -->
