import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { createClient } from '@libsql/client'

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
})

export default buildConfig({
  db: sqliteAdapter({
    client,
  }),
})
