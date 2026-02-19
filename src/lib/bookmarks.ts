export function getSessionId(): string {
  let sessionId = localStorage.getItem('news_session_id');

  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem('news_session_id', sessionId);
  }

  return sessionId;
}

export function getBookmarks(): Set<string> {
  const bookmarks = localStorage.getItem('bookmarked_articles');
  return bookmarks ? new Set(JSON.parse(bookmarks)) : new Set();
}

export function addBookmark(articleId: string): void {
  const bookmarks = getBookmarks();
  bookmarks.add(articleId);
  localStorage.setItem('bookmarked_articles', JSON.stringify([...bookmarks]));
}

export function removeBookmark(articleId: string): void {
  const bookmarks = getBookmarks();
  bookmarks.delete(articleId);
  localStorage.setItem('bookmarked_articles', JSON.stringify([...bookmarks]));
}

export function isBookmarked(articleId: string): boolean {
  return getBookmarks().has(articleId);
}
