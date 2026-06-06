export function ContactForm() {
  const inputClass =
    "min-h-13 w-full rounded-card border border-charcoal/12 bg-white px-4 text-charcoal outline-none transition focus:border-goldDark focus:ring-4 focus:ring-gold/25";

  return (
    <form className="grid gap-4 rounded-card border border-charcoal/10 bg-white p-6 shadow-soft md:grid-cols-2 md:p-8">
      {/* TODO: Wire this form to CRM/email backend before launch. */}
      <label className="grid gap-2 text-sm font-semibold text-charcoal">
        First Name
        <input className={inputClass} name="firstName" type="text" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-charcoal">
        Last Name
        <input className={inputClass} name="lastName" type="text" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-charcoal">
        Email
        <input className={inputClass} name="email" type="email" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-charcoal">
        Phone
        <input className={inputClass} name="phone" type="tel" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-charcoal md:col-span-2">
        Interest Type
        <select className={inputClass} name="interest">
          <option>Online Course</option>
          <option>Therapist Questions</option>
          <option>Becoming a Client</option>
          <option>Media Request</option>
          <option>General Inquiry</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-charcoal md:col-span-2">
        Message
        <textarea
          className={`${inputClass} min-h-40 py-4`}
          name="message"
        />
      </label>
      <button
        className="min-h-13 rounded-full bg-gold px-7 text-sm font-bold text-charcoal shadow-soft transition hover:-translate-y-0.5 hover:bg-goldDark md:col-span-2 md:w-fit"
        type="submit"
      >
        Send Inquiry
      </button>
    </form>
  );
}
