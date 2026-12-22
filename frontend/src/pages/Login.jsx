// useState is a React "hook". It lets a component remember values.
import { useState } from "react";
// Ready-made icons from the lucide-react package.
import { Leaf, Lock, ShieldCheck } from "lucide-react";

// Tailwind classes shared by both inputs, saved once so we don't repeat them.
const field =
  "h-11 w-full rounded-lg border border-slate-200 bg-white text-sm text-slate-900 outline-none focus:border-[#111f36] focus:ring-2 focus:ring-[#111f36]/20";
// Shared classes for the two outlined buttons.
const secondary =
  "rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#111f36] hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#111f36]";

// A component is a function that returns what to show on screen.
// The values inside { } are "props": settings the parent can pass in.
// Each one has a default, used when nothing is passed.
export default function SignIn({
  imageSrc = "/produce.jpg",
  onSignIn = () => {},
  onForgotPassword = () => {},
  onCreateAccount = () => {},
}) {
  // State: [current value, function that changes it] = useState(starting value).
  // When you call the "set" function, React redraws the screen with the new value.
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  // Runs when the form is submitted (button click or Enter key).
  const handleSubmit = (e) => {
    // Stops the browser from reloading the page.
    e.preventDefault();
    // Sends the typed values to the parent component.
    onSignIn({ email, password, remember });
  };

  // Everything below is JSX: it looks like HTML but is written inside JavaScript.
  // Use "className" instead of "class". "lg:" means "only on large screens".
  return (
    // Two equal columns on large screens, stacked on small screens.
    <main className="grid min-h-screen bg-white font-sans lg:grid-cols-2">
      {/* LEFT SIDE: branding, photo and footer, arranged top to bottom. */}
      <section className="flex flex-col bg-[#111f36] text-white">
        <div className="px-6 py-8 sm:px-12 sm:py-12">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#c9f2dc] text-[#111f36]">
              <Leaf size={24} aria-hidden="true" />
            </span>
            <span className="text-2xl font-bold">Marketlane</span>
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-wide text-[#b5e8cc]">
            The supermarket operations suite
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-snug tracking-tight sm:text-6xl sm:leading-[1.35]">
            Your store,
            <br />
            in sync.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            From the stockroom to the checkout lane, keep your team working from
            the same view of the store.
          </p>
        </div>

        {/* "flex-1" makes the photo fill the remaining height.
            "object-cover" crops the photo instead of stretching it. */}
        <div className="relative min-h-[260px] flex-1 bg-[#2c3a24]">
          <img
            src={imageSrc}
            alt="Crates of fresh broccoli, peppers, pears, limes and herbs"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <p className="flex items-center gap-2.5 px-6 py-6 text-xs text-slate-300 sm:px-12 lg:min-h-[105px] lg:items-start">
          <ShieldCheck size={16} className="shrink-0 text-[#b5e8cc]" aria-hidden="true" />
          Built for the people who keep stores running.
        </p>
      </section>

      {/* RIGHT SIDE: the sign-in area, centered both ways. */}
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[416px]">
          <p className="flex items-center gap-2 text-xs font-bold uppercase text-[#17664a]">
            <Lock size={14} aria-hidden="true" />
            Secure store access
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#111f36]">Sign in</h2>
          <p className="mt-4 text-sm text-slate-500">
            Enter your work credentials to access your store.
          </p>

          {/* onSubmit connects this form to handleSubmit above. */}
          <form onSubmit={handleSubmit} className="mt-6">
            {/* htmlFor matches the input's id, so clicking the label focuses the input. */}
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#111f36]">
              Work email
            </label>
            {/* A "controlled input": it shows the value from state,
                and onChange saves each keystroke back into state.
                e.target.value is the text currently in the box. */}
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@marketlane.example"
              className={`${field} px-3.5`}
            />

            <label htmlFor="password" className="mb-2 mt-5 block text-sm font-semibold text-[#111f36]">
              Password
            </label>
            {/* "relative" on the box and "absolute" on the icon places the lock inside the input. */}
            <div className="relative">
              <Lock
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className={`${field} pl-10 pr-3.5`}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              {/* A checkbox uses "checked" (true or false) instead of "value". */}
              <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-500">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 accent-[#111f36]"
                />
                Keep me signed in on this device
              </label>
              {/* type="button" stops this button from submitting the form.
                  onClick runs the function when the button is clicked. */}
              <button type="button" onClick={onForgotPassword} className={secondary}>
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="mt-4 h-11 w-full rounded-lg bg-[#111f36] px-4 text-left text-sm font-semibold text-white hover:bg-[#1d3150] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111f36]"
            >
              Sign in
            </button>
          </form>

          {/* Bottom row: link to create a new account. */}
          <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
            <span className="text-sm text-slate-500">New to Marketlane?</span>
            <button type="button" onClick={onCreateAccount} className={secondary}>
              Create account
            </button>
          </div>

          <p className="mt-5 text-xs text-slate-400">Marketlane · Store operations</p>
        </div>
      </section>
    </main>
  );
}