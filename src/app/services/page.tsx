export default function ServicesPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-semibold">Services</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-slate-800 p-5 bg-slate-900/50">
          <h2 className="font-semibold text-lg mb-2">On-Site Technical Support & Repair</h2>
          <p className="text-slate-300">
            Diagnostics, parts replacement, vacuum and source work, LC plumbing,
            calibration, and performance verification.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 p-5 bg-slate-900/50">
          <h2 className="font-semibold text-lg mb-2">Refurbished LC/MS Sales</h2>
          <p className="text-slate-300">
            Refurbished units qualified to OEM specs, with method-ready setup and
            warranty options.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 p-5 bg-slate-900/50">
          <h2 className="font-semibold text-lg mb-2">Preventive Maintenance</h2>
          <p className="text-slate-300">
            Scheduled PM, vacuum checks, tune/clean, LC service, and
            recommendations to minimize downtime.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 p-5 bg-slate-900/50">
          <h2 className="font-semibold text-lg mb-2">Operator Training</h2>
          <p className="text-slate-300">
            Practical user training: startup/shutdown, tuning, method basics,
            troubleshooting, and best practices.
          </p>
        </div>
      </div>
    </section>
  );
}
