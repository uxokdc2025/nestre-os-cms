#!/usr/bin/env node
/**
 * Hand-run rewrite of legacy Acuity booking URLs stored in Payload's Postgres
 * schema (`cms`, the schemaName in src/payload.config.ts).
 *
 * Not imported by the app. Not referenced by next.config.ts, the Payload
 * migration index, or the build/start scripts. Deploy does not run it.
 *
 *   node scripts/rewrite-acuity-urls.mjs --self-test
 *   DATABASE_URI=... node scripts/rewrite-acuity-urls.mjs
 *   DATABASE_URI=... node scripts/rewrite-acuity-urls.mjs --apply
 *
 * Without --apply the script only reads and prints the rows it would change.
 * With --apply it copies each affected row into cms.acuity_url_rewrite_backup
 * and then rewrites, in one transaction. A second --apply finds nothing and
 * writes nothing.
 *
 * DATABASE_URI is read from the environment, or from .env.local / .env when
 * the variable is unset. The value is never printed and never written into a
 * file. Use the direct Postgres URL, not the pooler URL.
 *
 * The scan covers every text, varchar, json, and jsonb column on base tables
 * in schema cms. In this project that is the Payload tables for the pages,
 * news, media, and users collections, the nav, footer, and brand globals,
 * and the custom cms.page_history table used by Studio undo.
 */

import { createRequire } from 'node:module'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const SCHEMA = 'cms'
const BACKUP_TABLE = 'acuity_url_rewrite_backup'
const ACUITY_OWNER = '23912005'
const SCHEDULE_NEEDLE = `schedule.php?owner=${ACUITY_OWNER}`
const CATALOG_NEEDLE = `catalog.php?owner=${ACUITY_OWNER}`

const args = process.argv.slice(2)
const apply = args.includes('--apply')
const selfTestOnly = args.includes('--self-test')
const unknown = args.filter((arg) => arg !== '--apply' && arg !== '--self-test')
if (unknown.length) {
  console.error(`Unknown argument: ${unknown.join(' ')}`)
  console.error('Usage: node scripts/rewrite-acuity-urls.mjs [--self-test] [--apply]')
  process.exit(1)
}

function compilePatterns() {
  const amp = '(?:&amp;|&)'
  const end = '(?=$|["\'\\s<>)])'
  const schedule = new RegExp(
    `https://app\\.acuityscheduling\\.com/schedule\\.php\\?owner=${ACUITY_OWNER}${amp}appointmentType=(\\d+)${end}`,
    'g',
  )
  const catalog = new RegExp(
    `https://app\\.acuityscheduling\\.com/catalog\\.php\\?owner=${ACUITY_OWNER}${amp}action=addCart${amp}clear=1${amp}id=(\\d+)${end}`,
    'g',
  )
  return { schedule, catalog }
}

export function rewriteAcuityUrls(value) {
  if (typeof value !== 'string' || value.length === 0) return value
  const { schedule, catalog } = compilePatterns()
  const scheduled = value.replace(schedule, (_match, id) => {
    return `https://app.acuityscheduling.com/schedule/1f29f701/?appointmentTypeIds[]=${id}`
  })
  return scheduled.replace(catalog, (match, id) => {
    const amp = match.includes('&amp;') ? '&amp;' : '&'
    return `https://app.acuityscheduling.com/catalog/1f29f701/?productId=${id}${amp}clearCart=true`
  })
}

function assertRewrite() {
  const schedule = (id) => `https://app.acuityscheduling.com/schedule/1f29f701/?appointmentTypeIds[]=${id}`
  const catalog = (id, amp = '&') => `https://app.acuityscheduling.com/catalog/1f29f701/?productId=${id}${amp}clearCart=true`
  const legacySchedule = (id, amp = '&') =>
    `https://app.acuityscheduling.com/schedule.php?owner=${ACUITY_OWNER}${amp}appointmentType=${id}`
  const legacyCatalog = (id, amp = '&') =>
    `https://app.acuityscheduling.com/catalog.php?owner=${ACUITY_OWNER}${amp}action=addCart${amp}clear=1${amp}id=${id}`

  const cases = [
    [legacySchedule('100859077'), schedule('100859077')],
    [legacySchedule('100365539', '&amp;'), schedule('100365539')],
    [legacyCatalog('2112997'), catalog('2112997')],
    [legacyCatalog('2112998', '&amp;'), catalog('2112998', '&amp;')],
    [
      `before ${legacySchedule('99094479')} mid ${legacyCatalog('2108854')} after`,
      `before ${schedule('99094479')} mid ${catalog('2108854')} after`,
    ],
    [
      'https://app.acuityscheduling.com/schedule/1f29f701/appointment/96663987/calendar/12875091?appointmentTypeIds[]=96663987',
      'https://app.acuityscheduling.com/schedule/1f29f701/appointment/96663987/calendar/12875091?appointmentTypeIds[]=96663987',
    ],
    [
      'https://app.acuityscheduling.com/catalog/1f29f701/?productId=2328855&clearCart=true',
      'https://app.acuityscheduling.com/catalog/1f29f701/?productId=2328855&clearCart=true',
    ],
    [`${legacySchedule('100859077')}&calendar=1`, `${legacySchedule('100859077')}&calendar=1`],
    [`<a href="${legacySchedule('100365539')}">book</a>`, `<a href="${schedule('100365539')}">book</a>`],
    [`<a href="${legacyCatalog('2112997', '&amp;')}">book</a>`, `<a href="${catalog('2112997', '&amp;')}">book</a>`],
  ]

  for (const [input, expected] of cases) {
    const got = rewriteAcuityUrls(input)
    if (got !== expected) {
      console.error('Rewrite self-test failed.')
      console.error(`in:  ${input}`)
      console.error(`got: ${got}`)
      console.error(`exp: ${expected}`)
      process.exit(1)
    }
    if (rewriteAcuityUrls(got) !== got) {
      console.error('Rewrite is not idempotent.')
      console.error(input)
      process.exit(1)
    }
  }
  console.log('Rewrite self-test passed.')
}

function quoteIdent(name) {
  if (!/^[a-z_][a-z0-9_]*$/.test(name)) {
    throw new Error(`Refusing unexpected SQL identifier: ${name}`)
  }
  return `"${name}"`
}

function qualified(table) {
  return `${quoteIdent(SCHEMA)}.${quoteIdent(table)}`
}

function loadDatabaseUri() {
  if (process.env.DATABASE_URI) return
  for (const file of ['.env.local', '.env']) {
    const path = resolve(process.cwd(), file)
    if (!existsSync(path)) continue
    for (const line of readFileSync(path, 'utf8').split('\n')) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eq = trimmed.indexOf('=')
      if (eq < 1) continue
      if (trimmed.slice(0, eq).trim() !== 'DATABASE_URI') continue
      let value = trimmed.slice(eq + 1).trim()
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1)
      }
      if (value) process.env.DATABASE_URI = value
      return
    }
  }
}

function safeError(err) {
  return String(err?.message || err).replace(/postgres(?:ql)?:\/\/\S+/gi, 'postgres://[redacted]')
}

function hasLegacy(value) {
  return typeof value === 'string' && (value.includes(SCHEDULE_NEEDLE) || value.includes(CATALOG_NEEDLE))
}

function urls(value) {
  return value.match(/https:\/\/app\.acuityscheduling\.com\/[^\s"'<>\\]*/g) || []
}

function changedUrls(before, after) {
  const afterUrls = new Set(urls(after))
  return urls(before).filter((url) => !afterUrls.has(url))
}

function castFor(dataType) {
  if (dataType === 'jsonb') return '::jsonb'
  if (dataType === 'json') return '::json'
  return ''
}

async function primaryKey(client, table) {
  const { rows } = await client.query(
    `SELECT a.attname
       FROM pg_index i
       JOIN pg_attribute a
         ON a.attrelid = i.indrelid
        AND a.attnum = ANY (i.indkey)
      WHERE i.indrelid = $1::regclass
        AND i.indisprimary
        AND a.attnum > 0
        AND NOT a.attisdropped
      ORDER BY array_position(i.indkey, a.attnum)`,
    [qualified(table)],
  )
  return rows.map((row) => row.attname)
}

async function columnsByTable(client) {
  const { rows } = await client.query(
    `SELECT c.table_name, c.column_name, c.data_type
       FROM information_schema.columns c
       JOIN information_schema.tables t
         ON t.table_schema = c.table_schema
        AND t.table_name = c.table_name
      WHERE c.table_schema = $1
        AND t.table_type = 'BASE TABLE'
        AND c.data_type IN ('text', 'character varying', 'json', 'jsonb')
        AND c.table_name <> $2
      ORDER BY c.table_name, c.ordinal_position`,
    [SCHEMA, BACKUP_TABLE],
  )
  const tables = new Map()
  for (const row of rows) {
    if (!tables.has(row.table_name)) tables.set(row.table_name, [])
    tables.get(row.table_name).push({ name: row.column_name, dataType: row.data_type })
  }
  return tables
}

function rowChanges(table, columns, row, pkNames) {
  const identity = {}
  for (const pk of pkNames) identity[pk] = row[`pk_${pk}`]
  const sets = []
  const unrecognized = []
  for (const column of columns) {
    const before = row[`col_${column.name}`]
    if (!hasLegacy(before)) continue
    const after = rewriteAcuityUrls(before)
    if (after === before || hasLegacy(after)) {
      const sampleSource = after === before ? before : after
      unrecognized.push({ table, column: column.name, identity, sample: urls(sampleSource).filter(hasLegacy).slice(0, 3) })
    }
    if (after !== before) sets.push({ ...column, before, after })
  }
  return { identity, sets, unrecognized, rowBefore: row.row_before }
}

async function scan(client, { forUpdate }) {
  const tables = await columnsByTable(client)
  const planned = []
  const unrecognized = []

  for (const [table, columns] of tables) {
    const pkFromDb = await primaryKey(client, table)
    const pkNames = pkFromDb.length ? pkFromDb : ['ctid']
    for (const name of [...pkNames, ...columns.map((column) => column.name)]) quoteIdent(name)

    const select = []
    if (!pkFromDb.length) select.push('ctid::text AS pk_ctid')
    for (const pk of pkFromDb) select.push(`${quoteIdent(pk)} AS ${quoteIdent(`pk_${pk}`)}`)
    for (const column of columns) {
      select.push(`${quoteIdent(column.name)}::text AS ${quoteIdent(`col_${column.name}`)}`)
    }
    if (forUpdate) select.push('to_jsonb(t) AS row_before')

    const where = columns
      .map((column) => `${quoteIdent(column.name)}::text LIKE $1 OR ${quoteIdent(column.name)}::text LIKE $2`)
      .join(' OR ')
    const lock = forUpdate ? ' FOR UPDATE OF t' : ''
    const sql = `SELECT ${select.join(', ')} FROM ${qualified(table)} AS t WHERE ${where}${lock}`
    const { rows } = await client.query(sql, [`%${SCHEDULE_NEEDLE}%`, `%${CATALOG_NEEDLE}%`])

    for (const row of rows) {
      const change = rowChanges(table, columns, row, pkNames)
      unrecognized.push(...change.unrecognized)
      if (change.sets.length) {
        planned.push({ table, pkNames, identity: change.identity, sets: change.sets, rowBefore: change.rowBefore })
      }
    }
  }

  return { planned, unrecognized }
}

function printPlan(planned, unrecognized) {
  for (const row of planned) {
    const where = Object.entries(row.identity)
      .map(([key, value]) => `${key}=${value}`)
      .join(', ')
    console.log(`${SCHEMA}.${row.table} ${where}`)
    for (const set of row.sets) {
      const from = changedUrls(set.before, set.after)
      const to = urls(set.after).filter((url) => !urls(set.before).includes(url))
      console.log(`  ${set.name}`)
      for (let i = 0; i < Math.max(from.length, to.length); i++) {
        if (from[i]) console.log(`    - ${from[i]}`)
        if (to[i]) console.log(`    + ${to[i]}`)
      }
    }
  }
  if (unrecognized.length) {
    console.log('Unrecognized legacy Acuity URLs (left unchanged):')
    for (const item of unrecognized) {
      const where = Object.entries(item.identity)
        .map(([key, value]) => `${key}=${value}`)
        .join(', ')
      console.log(`  ${SCHEMA}.${item.table}.${item.column} ${where}`)
      for (const url of item.sample) console.log(`    ${url}`)
    }
  }
  console.log(
    `${planned.length} row(s) to rewrite, ${unrecognized.length} unrecognized cell(s).`,
  )
}

async function applyChanges(client, planned) {
  await client.query(
    `CREATE TABLE IF NOT EXISTS ${qualified(BACKUP_TABLE)} (
       id bigserial PRIMARY KEY,
       backed_up_at timestamptz NOT NULL DEFAULT now(),
       source_table text NOT NULL,
       row_identity jsonb NOT NULL,
       row_before jsonb NOT NULL
     )`,
  )

  for (const row of planned) {
    await client.query(
      `INSERT INTO ${qualified(BACKUP_TABLE)} (source_table, row_identity, row_before)
       VALUES ($1, $2::jsonb, $3::jsonb)`,
      [row.table, JSON.stringify(row.identity), JSON.stringify(row.rowBefore)],
    )

    const assignments = row.sets.map((set, index) => {
      return `${quoteIdent(set.name)} = $${index + 1}${castFor(set.dataType)}`
    })
    const where = row.pkNames.map((pk, index) => {
      const placeholder = `$${row.sets.length + index + 1}`
      if (pk === 'ctid') return `ctid = ${placeholder}::tid`
      return `${quoteIdent(pk)} = ${placeholder}`
    })
    const values = [
      ...row.sets.map((set) => set.after),
      ...row.pkNames.map((pk) => row.identity[pk]),
    ]
    await client.query(
      `UPDATE ${qualified(row.table)} SET ${assignments.join(', ')} WHERE ${where.join(' AND ')}`,
      values,
    )
  }
}

async function main() {
  assertRewrite()
  if (selfTestOnly) return

  loadDatabaseUri()
  if (!process.env.DATABASE_URI) {
    console.error('DATABASE_URI is not set. Export the direct Postgres URL Payload uses, then run again.')
    process.exit(1)
  }

  // pg is already installed for Payload. Resolve it from that package so this
  // script does not add a dependency of its own.
  const require = createRequire(createRequire(import.meta.url).resolve('@payloadcms/db-postgres'))
  const pg = require('pg')
  const Client = pg.Client || pg.default?.Client
  const client = new Client({
    connectionString: process.env.DATABASE_URI,
    application_name: 'nestre-acuity-url-rewrite',
  })
  await client.connect()

  let exitCode = 0
  try {
    if (apply) await client.query('BEGIN')
    const { planned, unrecognized } = await scan(client, { forUpdate: apply })
    printPlan(planned, unrecognized)
    if (unrecognized.length) exitCode = 2

    if (!apply) {
      console.log('Dry run only. Re-run with --apply to back up and update.')
    } else if (!planned.length) {
      await client.query('ROLLBACK')
      console.log('Nothing to update.')
    } else {
      await applyChanges(client, planned)
      await client.query('COMMIT')
      console.log(`Backed up and updated ${planned.length} row(s) in ${SCHEMA}.${BACKUP_TABLE}.`)
    }
  } catch (err) {
    try {
      await client.query('ROLLBACK')
    } catch {
      // The connection may already be closed.
    }
    console.error(`Rewrite failed: ${safeError(err)}`)
    exitCode = 1
  } finally {
    await client.end()
  }
  process.exitCode = exitCode
}

main().catch((err) => {
  console.error(`Rewrite failed: ${safeError(err)}`)
  process.exit(1)
})
