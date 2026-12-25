import {sqliteTable,integer,text} from 'drizzle-orm/sqlite-core'
export const catalog=sqliteTable('catalog',{id:integer('id').primaryKey(),owner:text('owner').notNull(),revision:integer('revision').notNull(),data:text('data').notNull()})
