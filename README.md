# PgStack Drizzle Example

You can find a demo and detailed documentation here https://pgstack.io/docs.

## System dependencies

- Devbox
  - Bun
  - PostgreSQL

## Installation

```
make init
make up-services
make create
cp server/.env.sample server/.env
```

## Development

```
make install
make migrate
make up
```

The `server/drizzle` folder contains the `todos` table migration and a PgStack setup migration generated with:

```
cd server
bunx drizzle-kit generate --custom --name=pgstack
bunx pgstack-drizzle migration:generate --path drizzle/<generated-file>.sql
```
