import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { LogOut, Mail, MessageCircle, Phone, RefreshCw, Search } from "lucide-react";
import BeanLoader from "@/components/BeanLoader";
import { ApiError, apiRequest } from "@/lib/api";

/* ---------- Types (mirror public/api/schema.sql) ---------- */
const STATUSES = ["new", "confirmed", "roasting", "dispatched", "delivered", "cancelled"] as const;
type Status = (typeof STATUSES)[number];

interface Order {
  id: number;
  reference: string;
  status: Status;
  customer_type: "retail" | "wholesale";
  product_name: string;
  roast: string;
  size: string;
  grind: string;
  quantity: number;
  unit_price_npr: number | null;
  name: string;
  phone: string;
  email: string | null;
  business_name: string | null;
  address: string;
  city: string;
  notes: string | null;
  admin_note: string | null;
  created_at: string;
}

interface Message {
  id: number;
  reference: string;
  type: "general" | "wholesale" | "green" | "custom_roast";
  name: string;
  email: string;
  phone: string | null;
  business_name: string | null;
  details: Record<string, string> | null;
  message: string;
  handled: 0 | 1;
  created_at: string;
}

const STATUS_STYLE: Record<Status, string> = {
  new: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  confirmed: "bg-sky-500/15 text-sky-300 border-sky-500/40",
  roasting: "bg-orange-500/15 text-orange-300 border-orange-500/40",
  dispatched: "bg-violet-500/15 text-violet-300 border-violet-500/40",
  delivered: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
  cancelled: "bg-zinc-500/15 text-zinc-400 border-zinc-500/40",
};

const MESSAGE_LABEL: Record<Message["type"], string> = {
  general: "General",
  wholesale: "Wholesale",
  custom_roast: "Wholesale / custom roast",
  green: "Green beans",
};

const GRIND_LABEL: Record<string, string> = {
  whole: "Whole bean",
  espresso: "Espresso grind",
  filter: "Filter grind",
  "french-press": "French press grind",
};

const SIZE_LABEL: Record<string, string> = { "1kg": "1 kg", "500g": "500 g", "250g": "250 g" };

const npr = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;
const when = (s: string) => new Date(s.replace(" ", "T")).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

/** Nepali mobile numbers are often typed without the country code. */
const waNumber = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 && d.startsWith("9") ? `977${d}` : d;
};

const card = "rounded-lg border p-5";
const cardStyle = { borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" };
const input = "bg-transparent border rounded-sm px-3 py-2 font-body text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent";

/* ---------- Login ---------- */
const Login = ({ onLogin }: { onLogin: (csrf: string) => void }) => {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await apiRequest<{ csrf: string }>("admin.php?action=login", { body: { username, password } });
      onLogin(res.csrf);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: "#1A0F0A" }}>
      <form onSubmit={submit} className={`${card} w-full max-w-sm space-y-4`} style={cardStyle}>
        <div className="flex items-center gap-3 mb-2">
          <img src="/summit-logo.jpg" alt="" className="h-10 w-10 rounded-full" />
          <h1 className="font-display text-xl text-foreground">Summit admin</h1>
        </div>
        <label className="block font-body text-xs uppercase tracking-wider text-muted-foreground">
          Username
          <input className={`${input} w-full mt-1`} style={{ borderColor: "hsl(var(--border))" }} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
        </label>
        <label className="block font-body text-xs uppercase tracking-wider text-muted-foreground">
          Password
          <input type="password" className={`${input} w-full mt-1`} style={{ borderColor: "hsl(var(--border))" }} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" autoFocus />
        </label>
        {error && <p role="alert" className="font-body text-sm text-red-300">{error}</p>}
        <button disabled={busy} className="w-full py-3 rounded-sm bg-accent text-accent-foreground font-body text-sm font-semibold disabled:opacity-70">
          {busy ? "Checking…" : "Log in"}
        </button>
      </form>
    </div>
  );
};

/* ---------- Order card ---------- */
const OrderCard = ({ order, csrf, onSaved }: { order: Order; csrf: string; onSaved: () => void }) => {
  const [status, setStatus] = useState<Status>(order.status);
  const [note, setNote] = useState(order.admin_note ?? "");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const dirty = status !== order.status || note !== (order.admin_note ?? "");

  const save = async () => {
    setSaving(true);
    setMsg("");
    try {
      await apiRequest("admin.php?action=update_order", { body: { id: order.id, status, admin_note: note }, csrf });
      setMsg("Saved");
      onSaved();
    } catch (err) {
      setMsg(err instanceof ApiError ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const total = order.unit_price_npr ? npr(order.unit_price_npr * order.quantity) : "Price on request";
  const confirmText = `Namaste ${order.name}, this is Summit Nepali Coffee about your order ${order.reference}: ${order.quantity} × ${SIZE_LABEL[order.size] ?? order.size} ${order.product_name}, ${order.roast} roast. `;

  return (
    <article className={card} style={cardStyle}>
      <header className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg text-foreground">{order.reference}</span>
          <span className={`px-2 py-0.5 rounded-full border text-xs font-body capitalize ${STATUS_STYLE[order.status]}`}>{order.status}</span>
          {order.customer_type === "wholesale" && <span className="px-2 py-0.5 rounded-full border text-xs font-body text-accent border-accent/40">Wholesale</span>}
        </div>
        <time className="font-body text-xs text-muted-foreground">{when(order.created_at)}</time>
      </header>

      <div className="grid md:grid-cols-2 gap-4 font-body text-sm">
        <div>
          <p className="text-foreground font-medium">{order.quantity} × {SIZE_LABEL[order.size] ?? order.size} · {order.product_name}</p>
          <p className="text-muted-foreground capitalize">{order.roast} roast · {GRIND_LABEL[order.grind] ?? order.grind}</p>
          <p className="text-accent mt-1">{total}</p>
          {order.notes && <p className="mt-2 text-foreground/80 whitespace-pre-wrap"><span className="text-muted-foreground">Notes: </span>{order.notes}</p>}
        </div>
        <div>
          <p className="text-foreground">{order.name}{order.business_name ? ` · ${order.business_name}` : ""}</p>
          <p className="text-muted-foreground">{order.phone}{order.email ? ` · ${order.email}` : ""}</p>
          <p className="text-muted-foreground whitespace-pre-wrap">{order.address}, {order.city}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <a className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border text-xs text-foreground hover:text-accent" style={{ borderColor: "hsl(var(--border))" }} href={`tel:${order.phone.replace(/[^\d+]/g, "")}`}><Phone size={14} /> Call</a>
            <a className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold" style={{ backgroundColor: "#25D366", color: "#0b2e17" }} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${waNumber(order.phone)}?text=${encodeURIComponent(confirmText)}`}><MessageCircle size={14} /> WhatsApp</a>
            {order.email && <a className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border text-xs text-foreground hover:text-accent" style={{ borderColor: "hsl(var(--border))" }} href={`mailto:${order.email}?subject=${encodeURIComponent(`Your Summit Nepali Coffee order ${order.reference}`)}&body=${encodeURIComponent(confirmText)}`}><Mail size={14} /> Email</a>}
          </div>
        </div>
      </div>

      <footer className="mt-4 pt-4 border-t flex flex-col sm:flex-row gap-3 sm:items-start" style={{ borderColor: "hsl(var(--border))" }}>
        <select aria-label="Order status" value={status} onChange={(e) => setStatus(e.target.value as Status)} className={`${input} capitalize`} style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" }}>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <textarea aria-label="Internal note" rows={1} placeholder="Internal note (price agreed, payment, courier…)" value={note} onChange={(e) => setNote(e.target.value)} className={`${input} flex-1 resize-y`} style={{ borderColor: "hsl(var(--border))" }} />
        <div className="flex items-center gap-3">
          <button onClick={save} disabled={!dirty || saving} className="px-4 py-2 rounded-sm bg-accent text-accent-foreground font-body text-sm font-semibold disabled:opacity-40">{saving ? "Saving…" : "Save"}</button>
          {msg && <span className="font-body text-xs text-muted-foreground">{msg}</span>}
        </div>
      </footer>
    </article>
  );
};

/* ---------- Message card ---------- */
const MessageCard = ({ m, csrf, onSaved }: { m: Message; csrf: string; onSaved: () => void }) => {
  const toggle = async () => {
    await apiRequest("admin.php?action=update_message", { body: { id: m.id, handled: !m.handled }, csrf });
    onSaved();
  };
  return (
    <article className={card} style={{ ...cardStyle, opacity: m.handled ? 0.6 : 1 }}>
      <header className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg text-foreground">{m.reference}</span>
          <span className="px-2 py-0.5 rounded-full border text-xs font-body text-accent border-accent/40">{MESSAGE_LABEL[m.type]}</span>
        </div>
        <time className="font-body text-xs text-muted-foreground">{when(m.created_at)}</time>
      </header>
      <p className="font-body text-sm text-foreground">{m.name}{m.business_name ? ` · ${m.business_name}` : ""}</p>
      <p className="font-body text-sm text-muted-foreground">{m.email}{m.phone ? ` · ${m.phone}` : ""}</p>
      {m.details && (
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-body text-xs">
          {Object.entries(m.details).map(([k, v]) => (
            <div key={k} className="contents"><dt className="text-muted-foreground capitalize">{k.replace(/_/g, " ")}</dt><dd className="text-foreground/80">{v}</dd></div>
          ))}
        </dl>
      )}
      <p className="mt-3 font-body text-sm text-foreground/90 whitespace-pre-wrap">{m.message}</p>
      <footer className="mt-4 flex flex-wrap gap-2">
        <a className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border text-xs text-foreground hover:text-accent" style={{ borderColor: "hsl(var(--border))" }} href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: your enquiry ${m.reference}`)}`}><Mail size={14} /> Reply</a>
        {m.phone && <a className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold" style={{ backgroundColor: "#25D366", color: "#0b2e17" }} target="_blank" rel="noopener noreferrer" href={`https://wa.me/${waNumber(m.phone)}`}><MessageCircle size={14} /> WhatsApp</a>}
        <button onClick={toggle} className="px-3 py-1.5 rounded-sm border text-xs font-body text-foreground hover:text-accent" style={{ borderColor: "hsl(var(--border))" }}>
          {m.handled ? "Mark as open" : "Mark as handled"}
        </button>
      </footer>
    </article>
  );
};

/* ---------- Dashboard ---------- */
const Admin = () => {
  const [auth, setAuth] = useState<{ checked: boolean; csrf: string; ok: boolean; error: string }>({ checked: false, csrf: "", ok: false, error: "" });
  const [tab, setTab] = useState<"orders" | "messages">("orders");
  const [statusFilter, setStatusFilter] = useState<Status | "">("");
  const [query, setQuery] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [counts, setCounts] = useState<Partial<Record<Status, number>>>({});
  const [messages, setMessages] = useState<Message[]>([]);
  const [showHandled, setShowHandled] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    apiRequest<{ authenticated: boolean; csrf: string }>("admin.php?action=me")
      .then((r) => setAuth({ checked: true, csrf: r.csrf, ok: r.authenticated, error: "" }))
      .catch((err) => setAuth({ checked: true, csrf: "", ok: false, error: err instanceof ApiError ? err.message : "Backend unreachable." }));
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      if (tab === "orders") {
        const params = new URLSearchParams({ action: "orders" });
        if (statusFilter) params.set("status", statusFilter);
        if (query.trim()) params.set("q", query.trim());
        const r = await apiRequest<{ orders: Order[]; counts: Partial<Record<Status, number>> }>(`admin.php?${params}`);
        setOrders(r.orders);
        setCounts(r.counts);
      } else {
        const r = await apiRequest<{ messages: Message[] }>(`admin.php?action=messages${showHandled ? "" : "&handled=0"}`);
        setMessages(r.messages);
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setAuth((a) => ({ ...a, ok: false }));
    } finally {
      setLoading(false);
    }
  }, [tab, statusFilter, query, showHandled]);

  useEffect(() => {
    if (!auth.ok) return;
    load();
    const id = window.setInterval(load, 60_000);
    return () => window.clearInterval(id);
  }, [auth.ok, load]);

  const total = useMemo(() => Object.values(counts).reduce((a, b) => a + (b ?? 0), 0), [counts]);

  if (!auth.checked) return <BeanLoader fullScreen label="Loading admin…" />;
  if (auth.error && !auth.ok) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 text-center" style={{ backgroundColor: "#1A0F0A" }}>
        <div>
          <p className="font-display text-2xl text-foreground mb-2">Admin unavailable</p>
          <p className="font-body text-sm text-muted-foreground">{auth.error}</p>
          <Link to="/" className="inline-block mt-6 text-accent underline font-body text-sm">Back to site</Link>
        </div>
      </div>
    );
  }
  if (!auth.ok) return <Login onLogin={(csrf) => setAuth({ checked: true, csrf, ok: true, error: "" })} />;

  const logout = async () => {
    await apiRequest("admin.php?action=logout", { body: {}, csrf: auth.csrf }).catch(() => undefined);
    setAuth({ checked: true, csrf: "", ok: false, error: "" });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1A0F0A" }}>
      <header className="sticky top-0 z-20 border-b backdrop-blur" style={{ borderColor: "hsl(var(--border))", backgroundColor: "rgb(26 15 10 / 0.9)" }}>
        <div className="container mx-auto px-4 py-3 flex flex-wrap items-center gap-3 justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src="/summit-logo.jpg" alt="Summit Nepali Coffee" className="h-8 w-8 rounded-full" />
            <span className="font-display text-foreground">Admin</span>
          </Link>
          <nav className="flex gap-1 font-body text-sm" aria-label="Admin sections">
            {(["orders", "messages"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)} aria-current={tab === t ? "page" : undefined}
                className={`px-4 py-2 rounded-sm capitalize ${tab === t ? "bg-accent text-accent-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}`}>
                {t}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={load} aria-label="Refresh" className="p-2 text-muted-foreground hover:text-accent"><RefreshCw size={18} className={loading ? "animate-spin" : ""} /></button>
            <button onClick={logout} className="inline-flex items-center gap-1.5 px-3 py-2 font-body text-sm text-muted-foreground hover:text-accent"><LogOut size={16} /> Log out</button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {tab === "orders" ? (
          <>
            <div className="flex flex-wrap gap-2 mb-4">
              <button onClick={() => setStatusFilter("")} className={`px-3 py-1.5 rounded-full border font-body text-xs ${statusFilter === "" ? "border-accent text-foreground" : "text-muted-foreground"}`} style={statusFilter === "" ? undefined : { borderColor: "hsl(var(--border))" }}>
                All ({total})
              </button>
              {STATUSES.map((s) => (
                <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-full border font-body text-xs capitalize ${statusFilter === s ? STATUS_STYLE[s] : "text-muted-foreground"}`} style={statusFilter === s ? undefined : { borderColor: "hsl(var(--border))" }}>
                  {s} ({counts[s] ?? 0})
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); load(); }} className="flex gap-2 mb-6 max-w-md">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search reference, name, phone, email…" className={`${input} w-full pl-9`} style={{ borderColor: "hsl(var(--border))" }} />
              </div>
              <button className="px-4 rounded-sm border font-body text-sm text-foreground" style={{ borderColor: "hsl(var(--border))" }}>Search</button>
            </form>
            {loading && orders.length === 0 ? <div className="py-16 flex justify-center"><BeanLoader label="Loading orders…" /></div> : orders.length === 0 ? (
              <p className="font-body text-muted-foreground py-16 text-center">No orders here yet.</p>
            ) : (
              <div className="space-y-4">{orders.map((o) => <OrderCard key={`${o.id}-${o.status}-${o.admin_note}`} order={o} csrf={auth.csrf} onSaved={load} />)}</div>
            )}
          </>
        ) : (
          <>
            <label className="inline-flex items-center gap-2 mb-6 font-body text-sm text-muted-foreground">
              <input type="checkbox" checked={showHandled} onChange={(e) => setShowHandled(e.target.checked)} /> Show handled messages
            </label>
            {loading && messages.length === 0 ? <div className="py-16 flex justify-center"><BeanLoader label="Loading messages…" /></div> : messages.length === 0 ? (
              <p className="font-body text-muted-foreground py-16 text-center">No open messages.</p>
            ) : (
              <div className="space-y-4">{messages.map((m) => <MessageCard key={`${m.id}-${m.handled}`} m={m} csrf={auth.csrf} onSaved={load} />)}</div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Admin;
