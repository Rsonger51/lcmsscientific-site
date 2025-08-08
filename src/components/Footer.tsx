export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-300">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="font-semibold text-slate-200">LCMS Scientific</p>
            <p>Excellence in mass spectrometry sales, service, and training.</p>
          </div>
          <div className="md:text-right space-y-1">
            <p>
              Sales: <a className="text-blue-400 hover:underline" href="mailto:sales@lcmsscientific.com">sales@lcmsscientific.com</a>
            </p>
            <p>
              Support: <a className="text-blue-400 hover:underline" href="mailto:support@lcmsscientific.com">support@lcmsscientific.com</a>
            </p>
            <p>
              Invoicing: <a className="text-blue-400 hover:underline" href="mailto:invoicing@lcmsscientific.com">invoicing@lcmsscientific.com</a>
            </p>
          </div>
        </div>
        <p className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} LCMS Scientific. All rights reserved.</p>
      </div>
    </footer>
  );
}
