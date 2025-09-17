/* eslint-disable @next/next/no-img-element */
import { FiChevronLeft, FiHeart } from "react-icons/fi";
import { LuShare } from "react-icons/lu";

export default function ProfilePage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--background)" }}>
      <div className="max-w-md mx-auto relative">
        {/* Top banner using #212528 */}
        <div className="h-44" style={{ backgroundColor: "#212528" }}>
          <div className="px-4 pt-4 flex items-center justify-between">
            <button className="p-2" style={{ color: "white" }}>
              <FiChevronLeft size={20} />
            </button>
            <button className="p-2" style={{ color: "white" }}>
              <LuShare size={20} />
            </button>
          </div>
        </div>

        {/* Card overlapping banner uses var(--secondary) so it contrasts with the page background */}
        <div className="-mt-24 relative">
          {/* Left purple gradient accent */}
          {/* <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(ellipse_at_top_right,rgba(173,216,230,0.11),transparent_50%)]" /> */}

          <div
            className="rounded-2xl p-6"
            style={{ background: "var(--background)" }}
          >
            <div className="flex flex-col items-center -mt-12">
              <img
                src="https://media.istockphoto.com/id/1194645897/vector/portrait-of-a-strong-beautiful-woman-in-profile-with-blond-hair.jpg?s=612x612&w=0&k=20&c=9Z02rn2gyyxGicLuqrAV1fCKZndMRS5FzgRn93zoX1Y="
                alt="profile"
                className="w-24 h-24 rounded-full shadow-md"
                style={{ border: "4px solid var(--background)" }}
              />

              <h2
                className="mt-4 text-lg font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                Madelyn Dias
              </h2>

              <div className="mt-4 w-full">
                {/* stats panel (kept #212528 color for the segment look) */}
                <div
                  className="rounded-full overflow-hidden"
                  style={{ backgroundColor: "#212528" }}
                >
                  <div className="grid grid-cols-3 text-center text-white px-4 py-5">
                    <div>
                      <div className="text-xs opacity-80">POINTS</div>
                      <div className="mt-1 text-lg font-bold">590</div>
                    </div>
                    <div>
                      <div className="text-xs opacity-80">WORLD RANK</div>
                      <div className="mt-1 text-lg font-bold">#1,438</div>
                    </div>
                    <div>
                      <div className="text-xs opacity-80">LOCAL RANK</div>
                      <div className="mt-1 text-lg font-bold">#56</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* small controls / icons row */}
              <div className="mt-5 flex items-center gap-4">
                <button
                  className="px-3 py-1 rounded-lg"
                  style={{
                    background: "var(--background)",
                    color: "var(--foreground)",
                    border: "1px solid rgba(0,0,0,0.06)",
                  }}
                >
                  Follow
                </button>
                <button
                  className="px-3 py-1 rounded-lg"
                  style={{
                    background: "var(--background)",
                    color: "var(--foreground)",
                    border: "1px solid rgba(0,0,0,0.06)",
                  }}
                >
                  Message
                </button>
              </div>
            </div>
            <h2
              className="mt-4 text-center text-lg font-semibold"
              style={{ color: "var(--foreground)" }}
            >
              Earned Badges
            </h2>
            {/* Badges grid: paste badge images here */}
            <div className="mt-4">
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 px-4">
                {/* Replace the src attributes with your badge image URLs */}
                <div className="flex items-center justify-center">
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/11881/11881962.png"
                    alt="badge-1"
                    className="w-20 h-20 rounded-lg shadow-sm  object-cover"
                  />
                </div>
                <div className="flex items-center justify-center">
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/18407/18407521.png"
                    alt="badge-2"
                    className="w-20 h-20 rounded-lg shadow-sm  object-cover"
                  />
                </div>
                <div className="flex items-center justify-center">
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/18407/18407469.png"
                    alt="badge-3"
                    className="w-20 h-20 rounded-lg shadow-sm  object-cover"
                  />
                </div>
                <div className="flex items-center justify-center">
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/671/671142.png"
                    alt="badge-4"
                    className="w-20 h-20 rounded-lg shadow-sm  object-cover"
                  />
                </div>
                <div className="flex items-center justify-center">
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/671/671149.png"
                    alt="badge-4"
                    className="w-20 h-20 rounded-lg shadow-sm  object-cover"
                  />
                </div>
                <div className="flex items-center justify-center">
                  <img
                    src="https://cdn-icons-png.flaticon.com/128/671/671150.png"
                    alt="badge-4"
                    className="w-20 h-20 rounded-lg shadow-sm  object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
