export default function ContactPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-semibold">Contact</h1>
      <p className="text-slate-300">We’ll reply within 24 hours.</p>

      <ul className="space-y-2 text-slate-300">
        <li>Sales — <a className="text-blue-400 hover:underline" href="mailto:sales@lcmsscientific.com">sales@lcmsscientific.com</a></li>
        <li>Support — <a className="text-blue-400 hover:underline" href="mailto:support@lcmsscientific.com">support@lcmsscientific.com</a></li>
        <li>Invoicing — <a className="text-blue-400 hover:underline" href="mailto:invoicing@lcmsscientific.com">invoicing@lcmsscientific.com</a></li>
      </ul>
    </section>
  );
}
