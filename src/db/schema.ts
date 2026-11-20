import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

// Define 'users' table using Firebase Auth UID
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Define 'newsletter_subscribers' table
export const newsletterSubscribers = pgTable('newsletter_subscribers', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  status: text('status').default('subscribed').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Define 'exchange_rate_history' table
export const exchangeRateHistory = pgTable('exchange_rate_history', {
  id: serial('id').primaryKey(),
  rateInToman: integer('rate_in_toman').notNull(),
  rateInRials: integer('rate_in_rials').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  // Define relations if needed in the future
}));
