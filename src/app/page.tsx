export default function HomePage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl md:text-5xl font-bold">
        Refurbished LC/MS • OEM-Grade Service • Operator Training
      </h1>
      <p className="text-slate-300 max-w-3xl">
        LCMS Scientific is a sales and service provider for LC/MS instrumentation,
        refurbished to meet OEM specifications. We support AB/Sciex, Thermo
        Finnigan, Micromass, and Agilent systems with on-site technical support,
        repair, preventive maintenance, and hands-on training.
      </p>

      <div className="flex flex-wrap gap-3">
        <a href="/services" className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500">
          View Services
        </a>
        <a href="/contact" className="px-4 py-2 rounded-md bg-slate-800 hover:bg-slate-700">
          Contact Us
        </a>
      </div>
    </section>
  );
}

