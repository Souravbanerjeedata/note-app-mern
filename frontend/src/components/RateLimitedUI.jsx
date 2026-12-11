import { ZapIcon } from "lucide-react";

const RateLimitedUI = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="rounded-3xl border border-primary/20 bg-primary/8 shadow-2xl shadow-black/20">
        <div className="flex flex-col items-center p-8 md:flex-row md:p-10">
          <div className="mb-5 flex-shrink-0 rounded-2xl bg-primary/15 p-4 md:mb-0 md:mr-7">
            <ZapIcon className="size-10 text-primary" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="mb-2 text-xl font-bold tracking-tight text-[#f0edf7]">Rate Limit Reached</h3>
            <p className="text-base-content mb-1">
              You've made too many requests in a short period. Please wait a
              moment.
            </p>
            <p className="text-sm text-base-content/70">
              Try again in a few seconds for the best experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RateLimitedUI;
