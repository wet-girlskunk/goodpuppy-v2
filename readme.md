# GoodPuppy

## Requirements
- Node
- pnpm
- Wireguard (for tunneling to staging backend server)

## Set up
### Server
You need a working `/apps/api/.env`. Clients currently point towards the staging backend so you will have to ask the lead dev for a `.env`.

### Client
Works out of the box. You can run `pnpm i` if you really like.

## Running the application
### Server
Clients currently point towards a staging server so you don't need to run your own server! If you really want to run a server locally and get a lot of errors you can start with:

From `/apps/api`:
```
> pnpm run dev
```

You will have to modify some code somewhere to point the client to your own server though.

### Client
Make sure your VPN is running to tunnel to the staging server:
```
sudo wg-quick up wg0
```

Then:
```
> pnpm --filter mobile start
```

<!--
ReactNative/Expo for cross-platform monorepo dev
TS backend -> postgres/redis stack
Schema from pocketbase available in packages/shared/src/schema.ts -->
