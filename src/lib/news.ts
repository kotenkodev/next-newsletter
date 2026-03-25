import sql from "better-sqlite3";
import type { News } from "../types/news";

const db = sql("data.db");

export function getAllNews(): News[] {
  return db.prepare("SELECT * FROM news").all() as News[];
}

export function getNewsItem(slug: string): News {
  const newsItem = db
    .prepare("SELECT * FROM news WHERE slug = ?")
    .get(slug) as News;

  return newsItem;
}

export function getLatestNews(): News[] {
  return db
    .prepare("SELECT * FROM news ORDER BY date DESC LIMIT 3")
    .all() as News[];
}

export function getAvailableNewsYears(): number[] {
  const rows = db
    .prepare("SELECT DISTINCT strftime('%Y', date) as year FROM news")
    .all();
  return rows
    .map((row) => Number((row as { year: string }).year))
    .sort((a, b) => b - a);
}

export function getAvailableNewsMonths(year: number | string): number[] {
  const rows = db
    .prepare(
      "SELECT DISTINCT strftime('%m', date) as month FROM news WHERE strftime('%Y', date) = ?",
    )
    .all(String(year));
  return rows
    .map((row) => Number((row as { month: string }).month))
    .sort((a, b) => b - a);
}

export function getNewsForYear(year: number | string): News[] {
  return db
    .prepare("SELECT * FROM news WHERE strftime('%Y', date) = ?")
    .all(String(year)) as News[];
}

export function getNewsForYearAndMonth(
  year: number | string,
  month: number | string,
): News[] {
  const monthStr = String(month).padStart(2, "0");
  return db
    .prepare(
      "SELECT * FROM news WHERE strftime('%Y', date) = ? AND strftime('%m', date) = ?",
    )
    .all(String(year), monthStr) as News[];
}
