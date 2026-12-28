export type Notice = { id: string; text: string; read: boolean };
export type Inbox = { page: Notice[]; unreadTotal: number };
export function markRead(inbox: Inbox, id: string): Inbox {
  const page = inbox.page.map(notice => notice.id === id ? { ...notice, read: true } : notice);
  // Intentional bug: the badge is recalculated from one page and loses unread items on other pages.
  return { page, unreadTotal: page.filter(notice => !notice.read).length };
}
