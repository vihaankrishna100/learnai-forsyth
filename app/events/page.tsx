import { events } from "@/lib/data";
import { Calendar, MapPin, Users, ArrowRight, Clock } from "lucide-react";

export const metadata = {
  title: "Events — LearnAI Forsyth",
};

export default function EventsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-700 dark:from-purple-900 dark:to-indigo-950 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Upcoming Events</h1>
          <p className="text-lg text-purple-100 max-w-xl mx-auto">
            In-person workshops, bootcamps, and roundtables across Forsyth County. All free to attend.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow"
              >
                {/* Color bar */}
                <div className="h-1 bg-gradient-to-r from-blue-500 to-indigo-600" />
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      event.type === "In-Person"
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                        : "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400"
                    }`}>
                      {event.type}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                      {event.audience}
                    </span>
                    {event.free ? (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400">
                        Free
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                        Paid
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{event.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">{event.description}</p>

                  <div className="grid sm:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Calendar className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{event.date}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Clock className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{event.time}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <MapPin className="w-4 h-4 mt-0.5 text-blue-500 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{event.location}</div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={event.registration}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-colors"
                  >
                    Register {event.free ? "Free" : "Now"} <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Suggest an Event */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Users className="w-10 h-10 text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Want a workshop at your school or office?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">
            We can bring a custom workshop to your school, business, or organization. Free for qualifying institutions.
          </p>
          <a
            href="mailto:workshops@learnai-forsyth.org"
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Request a Workshop
          </a>
        </div>
      </section>
    </>
  );
}
