import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { BeanIcon } from "@/components/BeanLoader";
import { ApiError, submitOrder } from "@/lib/api";
import { SITE, mailtoLink } from "@/config/site";
import {
  GRIND_OPTIONS,
  PACK_SIZES,
  formatNpr,
  type GrindId,
  type PackSizeId,
  type Product,
  type RoastLevel,
} from "@/data/products";

export type RoastChoice = RoastLevel | "custom";

interface OrderFormProps {
  product: Product;
  roast: RoastChoice;
  size: PackSizeId;
  grind: GrindId;
  quantity: number;
}

const inputClass =
  "w-full bg-transparent border rounded-sm px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent transition-colors";

const Field = ({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) => (
  <div>
    <label htmlFor={`order-${name}`} className="block font-body text-xs tracking-wider uppercase text-muted-foreground mb-2">
      {label}
    </label>
    {children}
    {error && (
      <p id={`order-${name}-error`} className="mt-1 font-body text-xs text-red-400">
        {error}
      </p>
    )}
  </div>
);

/** Order request form: no payment — we confirm price, delivery and payment with the customer. */
const OrderForm = ({ product, roast, size, grind, quantity }: OrderFormProps) => {
  const [customerType, setCustomerType] = useState<"retail" | "wholesale">("retail");
  const [form, setForm] = useState({ name: "", phone: "", email: "", business_name: "", address: "", city: "", notes: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState("");
  // WhatsApp number: from the site config, or from the server's config.php once an order is placed.
  const [waNumber, setWaNumber] = useState(SITE.whatsapp);

  const pack = PACK_SIZES.find((p) => p.id === size)!;
  const grindLabel = GRIND_OPTIONS.find((g) => g.id === grind)!.label;
  const roastLabel = roast === "custom" ? "Custom profile" : roast[0].toUpperCase() + roast.slice(1);
  const priceText = pack.price ? `${formatNpr(pack.price * quantity)} (${formatNpr(pack.price)}/kg)` : "Price on request";

  const summary = [
    `${quantity} × ${pack.label} ${product.name} (${product.altitude})`,
    `Roast: ${roastLabel} · Grind: ${grindLabel}`,
    `Price: ${priceText}`,
  ].join("\n");

  const messageText = (ref?: string) =>
    [
      ref ? `Order request ${ref}` : "Order request",
      summary,
      "",
      `Name: ${form.name}`,
      customerType === "wholesale" && form.business_name ? `Business: ${form.business_name}` : "",
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : "",
      `Address: ${form.address}, ${form.city}`,
      form.notes ? `Notes: ${form.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (fieldErrors[key]) setFieldErrors(({ [key]: _removed, ...rest }) => rest);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    setFieldErrors({});
    try {
      const res = await submitOrder({
        product_id: product.id,
        roast,
        size,
        grind,
        quantity,
        customer_type: customerType,
        ...form,
      });
      setReference(res.reference);
      if (res.whatsapp) setWaNumber(res.whatsapp);
      setState("sent");
    } catch (err) {
      const apiErr = err instanceof ApiError ? err : new ApiError("Something went wrong.", 0);
      setFieldErrors(apiErr.fields);
      setError(apiErr.message);
      setState("error");
    }
  };

  const wa = waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(messageText(reference || undefined))}` : "";
  const mail = mailtoLink(`Coffee order${reference ? ` ${reference}` : ""} – ${product.name}`, messageText(reference || undefined));

  if (state === "sent") {
    return (
      <div className="rounded-xl border p-8 text-center" style={{ borderColor: "hsl(var(--accent) / 0.4)", backgroundColor: "hsl(var(--card))" }}>
        <CheckCircle2 className="mx-auto mb-4 text-accent" size={40} />
        <h3 className="font-display text-2xl font-bold text-foreground mb-2">Order request received</h3>
        <p className="font-body text-sm text-muted-foreground mb-1">
          Your reference is <strong className="text-foreground">{reference}</strong>.
        </p>
        <p className="font-body text-sm text-muted-foreground mb-6">
          We'll call or message you on <strong className="text-foreground">{form.phone}</strong> to confirm price, delivery and payment.
        </p>
        <pre className="text-left whitespace-pre-wrap font-body text-xs text-muted-foreground rounded-lg p-4 mb-6" style={{ backgroundColor: "hsl(var(--mocha))" }}>
          {summary}
        </pre>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm font-body text-sm font-semibold"
              style={{ backgroundColor: "#25D366", color: "#0b2e17" }}>
              <MessageCircle size={16} /> Also send on WhatsApp
            </a>
          )}
          <a href={mail} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border font-body text-sm text-foreground" style={{ borderColor: "hsl(var(--border))" }}>
            <Mail size={16} /> Email a copy to us
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl border p-6 sm:p-8 space-y-5" style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))" }}>
      <div>
        <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-1">Order request</p>
        <h2 className="font-display text-2xl font-bold text-foreground">Where should we deliver?</h2>
        <p className="font-body text-sm text-muted-foreground mt-2">
          No online payment needed. Send your request and we'll contact you to confirm price, delivery and payment (cash on delivery or bank/wallet transfer).
        </p>
      </div>

      <div className="flex gap-2" role="radiogroup" aria-label="Customer type">
        {(["retail", "wholesale"] as const).map((t) => (
          <button key={t} type="button" role="radio" aria-checked={customerType === t} onClick={() => setCustomerType(t)}
            className="flex-1 px-4 py-2.5 rounded-sm border font-body text-sm transition-colors"
            style={{
              borderColor: customerType === t ? "hsl(var(--accent))" : "hsl(var(--border))",
              backgroundColor: customerType === t ? "hsl(var(--accent) / 0.1)" : "transparent",
              color: customerType === t ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
            }}>
            {t === "retail" ? "Personal / home" : "Café / business (wholesale)"}
          </button>
        ))}
      </div>

      {/* Honeypot: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} /></label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Full name *" name="name" error={fieldErrors.name}>
          <input id="order-name" required maxLength={120} autoComplete="name" value={form.name} onChange={set("name")}
            aria-invalid={!!fieldErrors.name} className={inputClass} style={{ borderColor: "hsl(var(--border))" }} />
        </Field>
        <Field label="Phone / WhatsApp *" name="phone" error={fieldErrors.phone}>
          <input id="order-phone" required type="tel" maxLength={40} autoComplete="tel" placeholder="98XXXXXXXX" value={form.phone} onChange={set("phone")}
            aria-invalid={!!fieldErrors.phone} className={inputClass} style={{ borderColor: "hsl(var(--border))" }} />
        </Field>
        <Field label="Email (optional)" name="email" error={fieldErrors.email}>
          <input id="order-email" type="email" maxLength={190} autoComplete="email" value={form.email} onChange={set("email")}
            aria-invalid={!!fieldErrors.email} className={inputClass} style={{ borderColor: "hsl(var(--border))" }} />
        </Field>
        {customerType === "wholesale" ? (
          <Field label="Business name" name="business_name" error={fieldErrors.business_name}>
            <input id="order-business_name" maxLength={160} autoComplete="organization" value={form.business_name} onChange={set("business_name")}
              className={inputClass} style={{ borderColor: "hsl(var(--border))" }} />
          </Field>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>

      <Field label="Delivery address *" name="address" error={fieldErrors.address}>
        <textarea id="order-address" required rows={2} maxLength={500} autoComplete="street-address" placeholder="Street, tole, ward number, landmark"
          value={form.address} onChange={set("address")} aria-invalid={!!fieldErrors.address}
          className={`${inputClass} resize-none`} style={{ borderColor: "hsl(var(--border))" }} />
      </Field>
      <Field label="City / district *" name="city" error={fieldErrors.city}>
        <input id="order-city" required maxLength={120} autoComplete="address-level2" placeholder="Kathmandu" value={form.city} onChange={set("city")}
          aria-invalid={!!fieldErrors.city} className={inputClass} style={{ borderColor: "hsl(var(--border))" }} />
      </Field>
      <Field label={roast === "custom" ? "Describe your custom roast *" : "Notes (optional)"} name="notes" error={fieldErrors.notes}>
        <textarea id="order-notes" rows={3} maxLength={2000} required={roast === "custom"}
          placeholder={roast === "custom" ? "Brew method, target flavour, roast colour, monthly volume…" : "Delivery time, gift note, anything else"}
          value={form.notes} onChange={set("notes")} className={`${inputClass} resize-none`} style={{ borderColor: "hsl(var(--border))" }} />
      </Field>

      {state === "error" && (
        <div className="rounded-sm border p-4 font-body text-sm" style={{ borderColor: "rgb(248 113 113 / 0.5)", backgroundColor: "rgb(248 113 113 / 0.08)" }} role="alert">
          <p className="text-red-300 mb-2">{error}</p>
          {Object.keys(fieldErrors).length === 0 && (
            <p className="text-muted-foreground">
              You can also send this order directly:{" "}
              {wa && (<><a className="text-accent underline" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>{" · "}</>)}
              <a className="text-accent underline" href={mail}>email {SITE.email}</a>
            </p>
          )}
        </div>
      )}

      <button type="submit" disabled={state === "sending"}
        className="w-full py-4 rounded-sm font-body text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-opacity disabled:opacity-80"
        style={{ backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
        {state === "sending" ? (
          <span className="flex items-center gap-3" role="status"><BeanIcon size={20} /> Sending your order…</span>
        ) : (
          <><Send size={16} /> Send order request · {priceText}</>
        )}
      </button>
    </form>
  );
};

export default OrderForm;
