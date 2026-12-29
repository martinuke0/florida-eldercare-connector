import caregivers from '../data/caregivers';

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Reliable help for your parent in Florida</h1>
      <p className="text-lg mb-8 text-stone-600">
        Florida has one of the worst caregiver shortages in the country. Families wait weeks. We connect you directly with independent caregivers who have availability.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {caregivers.map((c) => (
          <div key={c.id} className="bg-white p-6 rounded-lg shadow-sm border border-stone-200">
            <h2 className="text-xl font-semibold">{c.name}</h2>
            <p className="text-sm text-emerald-700 mb-2">{c.city} · {c.experience} years experience</p>
            <p className="mb-3">{c.bio}</p>
            <p className="text-sm text-stone-500">Rate: {c.rate}</p>
            <a href={`tel:${c.phone}`} className="inline-block mt-4 bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700">
              Contact
            </a>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-lg border border-stone-200">
        <h2 className="text-2xl font-semibold mb-4">Request a caregiver</h2>
        <form className="space-y-4">
          <input className="w-full border p-3 rounded" placeholder="Your name" />
          <input className="w-full border p-3 rounded" placeholder="Phone" />
          <input className="w-full border p-3 rounded" placeholder="City / Area" />
          <select className="w-full border p-3 rounded">
            <option>A few hours a week</option>
            <option>Daily help</option>
            <option>Live-in / overnight</option>
          </select>
          <textarea className="w-full border p-3 rounded" rows={3} placeholder="What kind of help is needed?" />
          <button type="button" className="bg-emerald-600 text-white px-6 py-3 rounded font-medium">
            Find matches
          </button>
        </form>
        <p className="text-sm text-stone-500 mt-4">Demo form. Connect to email or a real database next.</p>
      </div>
    </main>
  );
}
