import { webinars } from "@/lib/data";
import { Video, Clock, User, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Webinars — LearnAI Forsyth",
};

export default function WebinarsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-cyan-600 dark:from-blue-900 dark:to-cyan-950 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
            <Video className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Online Webinars</h1>
          <p className="text-lg text-blue-100 max-w-xl mx-auto">
            Join live from anywhere. All webinars are free, interactive, and built for real people — not tech experts.
          </p>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-14 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {[
              { step: "1", title: "Register Free", desc: "Click the register button for your chosen webinar. No account required." },
              { step: "2", title: "Get the Link", desc: "You'll receive a Zoom link via email before the webinar starts." },
              { step: "3", title: "Join & Learn", desc: "Attend live, ask questions, and leave with practical knowledge." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mb-3">
                  {step}
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Webinar List */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Upcoming Webinars</h2>
          <div className="space-y-6">
            {webinars.map((webinar) => (
              <div
                key={webinar.id}
                className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                      <Video className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400">
                        Free
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400">
                        Online
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{webinar.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{webinar.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-5">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {webinar.date} · {webinar.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User className="w-4 h-4" />
                        Hosted by {webinar.host}
                      </span>
                    </div>
                    <a
                      href={webinar.registration}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-colors"
                    >
                      Register Now <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Can't Make It */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Can't make a live session?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Sign up anyway — registered attendees receive a recording link after the webinar ends.
          </p>
          <a
            href="mailto:hello@learnai-forsyth.org"
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Contact Us About Recordings
          </a>
        </div>
      </section>
    </>
  );
}
