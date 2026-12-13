import { useState } from "react";
import { company } from "../constants";

const field =
  "w-full rounded-xl bg-white px-4 py-3 text-neutral-900 outline-none ring-1 ring-neutral-200 transition focus:ring-2 focus:ring-primary";

const Contact = () => {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nFormat: ${d.format}\nCity: ${d.city}\n\n${d.message}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Quote request: ${d.format}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="bg-[#f5f5f7] py-24">
      <div className="container mx-auto grid gap-14 px-5 lg:grid-cols-2 2xl:px-0">
        <div>
          <h2 className="text-4xl font-semibold text-neutral-900 lg:text-7xl">
            Let’s put your brand on the skyline.
          </h2>
          <p className="mt-6 max-w-md text-lg text-dark-100 lg:text-xl">
            Tell us what you’re planning. We’ll come back with sites,
            availability and a clear quote.
          </p>
          <ul className="mt-8 space-y-2 text-lg text-neutral-900">
            <li>{company.phone}</li>
            <li>{company.email}</li>
            <li className="text-dark-100">{company.address}</li>
          </ul>
        </div>

        {sent ? (
          <div className="flex flex-col justify-center rounded-3xl bg-white p-10">
            <h3 className="text-3xl font-semibold text-neutral-900">
              Thank you.
            </h3>
            <p className="mt-3 text-dark-100">
              Your email app should have opened with your request. Our team will
              reply shortly.
            </p>
            <button
              className="mt-6 w-fit text-primary hover:underline cursor-pointer"
              onClick={() => setSent(false)}
            >
              Send another request
            </button>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="grid gap-4 rounded-3xl bg-white p-8 sm:grid-cols-2 lg:p-10"
          >
            <input
              name="name"
              required
              placeholder="Your name"
              className={field}
            />
            <input
              name="phone"
              required
              type="tel"
              placeholder="Phone"
              className={field}
            />
            <input
              name="email"
              type="email"
              placeholder="Email (optional)"
              className={`${field} sm:col-span-2`}
            />
            <select name="format" defaultValue="Hoardings" className={field}>
              {[
                "Hoardings",
                "Metros",
                "Banners",
                "Posters",
                "Foodcarts",
                "Not sure yet",
              ].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <input
              name="city"
              required
              placeholder="City"
              className={field}
            />
            <textarea
              name="message"
              rows={4}
              placeholder="Campaign dates, budget, anything else"
              className={`${field} sm:col-span-2`}
            />
            <button
              type="submit"
              className="rounded-full bg-primary px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-neutral-900 sm:col-span-2 cursor-pointer"
            >
              Request a quote
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
