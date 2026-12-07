import LeadForm from "./LeadForm";

const services = [
  {
    icon: "🔧",
    title: "AC Repair",
    text: "AC not cooling, leaking or making noise? Our technicians find the problem and fix it fast.",
  },
  {
    icon: "🧼",
    title: "AC Servicing",
    text: "Deep cleaning, filter and coil cleaning, and gas top-up to keep your AC running efficiently.",
  },
  {
    icon: "❄️",
    title: "AC Installation",
    text: "Split, window and ducted AC units installed neatly and safely by certified technicians.",
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* Top bar */}
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <span className="text-xl font-bold text-sky-700">❄️ CoolFix AC</span>
        <a
          href="#quote"
          className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
        >
          Book now
        </a>
      </header>

      {/* Hero: headline + subheading */}
      <section className="mx-auto max-w-5xl px-5 pb-12 pt-8 text-center sm:pt-16">
        <p className="mb-4 inline-block rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-800">
          Serving all areas of Dubai
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          Fast, reliable AC repair in Dubai
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          Same-day visits, fair prices, and friendly technicians. Tell us what you need and
          we&apos;ll reply on WhatsApp.
        </p>
        <a
          href="#quote"
          className="mt-8 inline-block rounded-xl bg-sky-600 px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-sky-700"
        >
          Get a free quote
        </a>
      </section>

      {/* Service cards */}
      <section className="mx-auto max-w-5xl px-5 pb-16">
        <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">Our services</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="text-3xl" aria-hidden="true">{service.icon}</div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-2 text-slate-600">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lead form */}
      <section id="quote" className="bg-sky-50 px-5 py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-center text-2xl font-bold text-slate-900">Book a technician</h2>
          <p className="mb-8 mt-2 text-center text-slate-600">
            Fill in your details. It takes less than a minute.
          </p>
          <div className="rounded-2xl bg-white p-6 shadow-md sm:p-8">
            <LeadForm />
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-slate-500">
        © CoolFix AC · Dubai, UAE · Demo site
      </footer>
    </main>
  );
}
