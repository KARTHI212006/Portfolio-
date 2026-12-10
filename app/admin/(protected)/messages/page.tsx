import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { deleteMessage, markAllMessagesRead, setMessageRead } from "../../actions";
import { ConfirmButton } from "../../_components/buttons";
import { formatDate } from "../../_components/format";

export const metadata = { title: "Messages" };

export default async function MessagesPage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  await requireAdmin();
  const { filter } = await searchParams;
  const unreadOnly = filter === "unread";
  const messages = await db().contactMessage.findMany({
    where: unreadOnly ? { read: false } : undefined,
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold tracking-tight">Messages</h1>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/admin/messages" aria-current={!unreadOnly ? "page" : undefined} className={`chip ${!unreadOnly ? "!border-red" : ""}`}>
            All
          </Link>
          <Link href="/admin/messages?filter=unread" aria-current={unreadOnly ? "page" : undefined} className={`chip ${unreadOnly ? "!border-red" : ""}`}>
            Unread
          </Link>
          {unreadCount > 0 && (
            <form action={markAllMessagesRead}>
              <button type="submit" className="btn-outline !min-h-[40px] !px-4">
                Mark all read
              </button>
            </form>
          )}
        </div>
      </div>

      {messages.length === 0 ? (
        <p className="mt-10 text-muted">{unreadOnly ? "No unread messages." : "No messages yet."}</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {messages.map((m) => (
            <li
              key={m.id}
              className={`rounded-2xl border bg-panel p-5 sm:p-6 ${m.read ? "border-line" : "border-red/70"}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="break-words font-medium">
                    {!m.read && <span className="mr-2 rounded-full bg-red-deep px-2 py-0.5 text-xs font-semibold text-white">New</span>}
                    {m.name}
                  </p>
                  <a href={`mailto:${m.email}`} className="break-all text-sm text-muted underline-offset-4 hover:text-fg hover:underline">
                    {m.email}
                  </a>
                  <p className="mt-1 text-xs text-muted">{formatDate(m.createdAt)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <form action={setMessageRead}>
                    <input type="hidden" name="id" value={m.id} />
                    <input type="hidden" name="read" value={m.read ? "0" : "1"} />
                    <button type="submit" className="btn-outline !min-h-[40px] !px-4">
                      {m.read ? "Mark unread" : "Mark read"}
                    </button>
                  </form>
                  <form action={deleteMessage}>
                    <input type="hidden" name="id" value={m.id} />
                    <ConfirmButton message="Delete this message permanently?">Delete</ConfirmButton>
                  </form>
                </div>
              </div>
              <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed">{m.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
