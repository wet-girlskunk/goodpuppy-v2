# GoodPuppy

## Requirements
- Node
- pnpm

## Set up
### Server
You need a working `/apps/api/.env`. Example coming soon

### Client
Works out of the box. You can run `pnpm i` if you really like.

## Running the application
### Server
To run the API server:
From `/apps/api`:
```
pnpm run dev
```
You will have to modify some code somewhere to point the client to your own server though.

### Client
```
pnpm --filter mobile start
