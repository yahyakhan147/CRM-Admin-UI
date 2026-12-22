import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Award, Building2, Calendar, Clock, Download, File, Folder, GraduationCap, Mail, MapPin, Pencil, Phone, Plus, Search, SlidersHorizontal, Stamp, Upload, Users,
} from "lucide-react";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

const card = "rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8 dark:border-slate-800 dark:bg-slate-900";
const muted = "text-slate-500 dark:text-slate-400";
const iconBtn = "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700";
const addBtn = "inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-200 px-4 py-3 text-sm font-semibold text-blue-950 hover:bg-blue-300 dark:bg-blue-500/20 dark:text-blue-200 dark:hover:bg-blue-500/30";
const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500";
const soft = "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400";
const dashed = "rounded-2xl border-2 border-dashed border-indigo-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-950/50";
const textLink = "cursor-pointer text-sm font-semibold text-blue-600 hover:underline focus-within:ring-2 focus-within:ring-blue-500 dark:text-blue-400";
const link = "text-blue-700 underline decoration-blue-200 underline-offset-4 dark:text-blue-400 dark:decoration-blue-800";

const locations = [
  {
    id: 1,
    name: "Storkower Strae",
    address: "Storkower Strae 101B, 10407 Berlin",
    phone: "01634486991",
    email: "info@sicherheitsausbildung-berlin.de",
  },
];

const fields = [
  null,
  { label: "Phone", value: "01634486991", href: "tel:01634486991" },
  { label: "Contact person", value: "Tariq Syed Ahmad" },
  { label: "Email", value: "info@sicherheitsausbildung-berlin.de", href: "mailto:info@sicherheitsausbildung-berlin.de" },
  { label: "Website", value: "http://sicherheitsausbildung-berlin.de/", href: "http://sicherheitsausbildung-berlin.de/" },
  { label: "Address", value: "Storkower Strae 101B, 10407 Berlin" },
  { label: "Commercial register ID", value: "HRB 259993 B" },
  { label: "Jurisdiction", value: "Amtsgericht Berlin Charlottenburg" },
  { label: "Tax ID", value: "29/429/30974" },
  { label: "VAT ID", value: "DE366055353" },
];

const exportGroups = [
  { name: "Common", icon: Folder, items: ["Classbook Files", "Contacts", "Attendance Files", "User Qualifications", "Funding Agencies"] },
  { name: "Participants", icon: Users, items: ["Participants", "Education Coupons", "Attendance Reports", "Participant Attachments", "Coaching Reports", "Participant Reports", "Activation Coupons", "Participant Forms"] },
  { name: "Lecturers", icon: GraduationCap, items: ["Lecturer Attachments", "Lecturer Conversation Protocols"] },
];

const allExportItems = exportGroups.flatMap((group) => group.items);

function useImagePreview() {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview.url);
    };
  }, [preview]);

  const pick = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setPreview((current) => {
        if (current) URL.revokeObjectURL(current.url);
        return { file, url: URL.createObjectURL(file) };
      });
    }
  };

  return [preview, pick];
}

const Header = ({ title, subtitle, children }) => (
  <div className="flex flex-wrap items-start justify-between gap-3">
    <div>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className={`text-sm ${muted}`}>{subtitle}</p>
    </div>
    {children}
  </div>
);

const EditButton = ({ label }) => (
  <button type="button" aria-label={label} className={iconBtn}>
    <Pencil className="h-5 w-5" />
  </button>
);

const FileRow = ({ icon: Icon, color, name, detail }) => (
  <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 sm:p-5 dark:bg-slate-900">
    <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${color}`}>
      <Icon className="h-6 w-6" />
    </div>
    <div className="min-w-[8rem] flex-1">
      <p className="break-all font-bold">{name}</p>
      <p className={`text-sm ${muted}`}>{detail}</p>
    </div>
    <div className="ml-auto flex gap-3">
      <button type="button" aria-label={`Download ${name}`} className={iconBtn}>
        <Download className="h-5 w-5" />
      </button>
      <EditButton label={`Edit ${name}`} />
    </div>
  </div>
);

function LocationCard({ location }) {
  const [stamp, pickStamp] = useImagePreview();
  const rows = [
    [MapPin, location.address, "No address added"],
    [Phone, location.phone, "No phone added"],
    [Mail, location.email, "No email added"],
  ];

  return (
    <article className="rounded-2xl border border-slate-200 p-4 sm:p-6 dark:border-slate-700">
      <div className="flex items-center gap-3">
        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl sm:h-14 sm:w-14 ${soft}`}>
          <MapPin className="h-6 w-6" />
        </div>
        <h3 className="min-w-0 flex-1 break-words text-lg font-bold">{location.name}</h3>
        <EditButton label={`Edit ${location.name}`} />
      </div>

      <ul className="mt-5 space-y-3 text-sm">
        {rows.map(([Icon, value, empty]) => (
          <li key={empty} className={`flex items-start gap-3 ${value ? "" : "text-slate-400 dark:text-slate-500"}`}>
            <Icon className={`h-5 w-5 shrink-0 ${muted}`} />
            <span className="min-w-0 break-words">{value || empty}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
        {stamp ? (
          <img src={stamp.url} alt={`Stamp for ${location.name}`} className="h-12 max-w-[8rem] rounded bg-white object-contain p-1" />
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-2 text-sm font-semibold text-orange-700 dark:bg-orange-500/15 dark:text-orange-400">
            <Stamp className="h-4 w-4" /> No stamp
          </span>
        )}
        <label className={textLink}>
          {stamp ? "Replace stamp" : "Upload stamp"}
          <input type="file" accept="image/*" onChange={pickStamp} className="sr-only" />
        </label>
      </div>
    </article>
  );
}

export default function OrganizationOverview({ onMenuClick }) {
  const routeLocation = useLocation();
  const [tab, setTab] = useState(routeLocation.search === "?tab=locations" ? "Locations" : "Overview");
  const [documentQuery, setDocumentQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [selectedExports, setSelectedExports] = useState(allExportItems);
  const [orgStamp, pickOrgStamp] = useImagePreview();
  const showDocument = "tragerzertifikat.pdf tragerzertifizierung".includes(documentQuery.trim().toLowerCase());
  const locationResults = locations.filter((location) =>
    `${location.name} ${location.address}`.toLowerCase().includes(locationQuery.trim().toLowerCase())
  );
  const exportCount = selectedExports.length;

  const toggleExport = (item) =>
    setSelectedExports((current) =>
      current.includes(item) ? current.filter((selected) => selected !== item) : [...current, item]
    );

  const selectAllExports = (items) =>
    setSelectedExports((current) => [...new Set([...current, ...items])]);

  const countSelectedExports = (items) =>
    items.filter((item) => selectedExports.includes(item)).length;

  useEffect(() => {
    if (routeLocation.search === "?tab=locations") setTab("Locations");
  }, [routeLocation.search]);

  return (
    <>
      <Topbar title="Welcome, Fatima" subtitle="Student! Youre doing great." onMenuClick={onMenuClick} />

      <div className="min-h-screen p-0 text-slate-900 sm:p-0 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto space-y-6">
          <header>
            <nav aria-label="Breadcrumb" className={`text-sm ${muted}`}>
              Administration <span className="mx-2">/</span>
              <span className="font-medium text-teal-700 dark:text-teal-400">Organization</span>
            </nav>
            <h1 className="mt-2 break-words text-2xl font-bold sm:text-3xl lg:text-3xl">MAB Sicherheitsinstitut GmbH</h1>
            <div className="mt-4 flex w-full gap-1 rounded-2xl bg-white p-1 shadow-sm sm:w-fit dark:bg-slate-900 text-sm">
              {["Overview", "Locations", "Export"].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setTab(name)}
                  aria-pressed={tab === name}
                  className={`flex-1 rounded-xl px-3 py-3 text-sm font-semibold sm:flex-none sm:px-8 ${
                    tab === name ? "bg-blue-950 text-white dark:bg-blue-600" : muted
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </header>

          {tab === "Locations" ? (
            <div className="grid items-start gap-6 lg:grid-cols-3 lg:gap-8">
              <section className={card}>
                <div className="flex items-center gap-4">
                  <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${soft}`}>
                    <Stamp className="h-7 w-7" />
                  </div>
                  <h2 className="text-xl font-bold">Org Stamp</h2>
                </div>
                <p className={`mt-6 text-sm leading-relaxed ${muted}`}>
                  This stamp is used by default on documents when a location has no stamp of its own.
                </p>
                <div className={`mt-5 flex flex-col items-center px-4 py-8 text-center ${dashed}`}>
                  {orgStamp ? (
                    <img src={orgStamp.url} alt="Organization stamp" className="max-h-40 max-w-full rounded-lg bg-white object-contain p-2" />
                  ) : (
                    <>
                      <div className="grid h-16 w-16 place-items-center rounded-full border border-slate-200 bg-white text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-blue-400">
                        <Upload className="h-7 w-7" />
                      </div>
                      <p className="mt-4 font-bold">No stamp uploaded yet</p>
                      <p className={`mt-2 text-sm ${muted}`}>Upload an image to use as the default stamp</p>
                    </>
                  )}
                  <label className={`mt-4 cursor-pointer focus-within:ring-2 focus-within:ring-blue-400 ${primary}`}>
                    <Upload className="h-4 w-4" />
                    {orgStamp ? "Replace stamp" : "Upload now"}
                    <input type="file" accept="image/*" onChange={pickOrgStamp} className="sr-only" />
                  </label>
                </div>
              </section>

              <section className={`lg:col-span-2 ${card}`}>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="mr-auto flex items-center gap-3 text-xl font-bold">
                    Locations
                    <span className={`rounded-full px-3 py-0.5 text-sm ${soft}`}>{locations.length}</span>
                  </h2>
                  <label className="flex w-full items-center gap-3 rounded-xl bg-slate-100 px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 sm:w-64 dark:bg-slate-800">
                    <Search className={`h-5 w-5 shrink-0 ${muted}`} />
                    <input
                      type="search"
                      value={locationQuery}
                      onChange={(event) => setLocationQuery(event.target.value)}
                      placeholder="Search locations"
                      aria-label="Search locations"
                      className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400"
                    />
                  </label>
                  <button type="button" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold sm:flex-none dark:border-slate-700">
                    <SlidersHorizontal className="h-4 w-4" /> Display
                  </button>
                  <button type="button" className={`flex-1 sm:flex-none ${primary}`}>
                    <Plus className="h-4 w-4" /> Add location
                  </button>
                </div>

                <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
                  {locationResults.map((location) => (
                    <LocationCard key={location.id} location={location} />
                  ))}
                  <button type="button" className={`flex min-h-[12rem] flex-col items-center justify-center gap-4 p-6 ${dashed}`}>
                    <span className={`grid h-16 w-16 place-items-center rounded-full ${soft}`}>
                      <Plus className="h-7 w-7" />
                    </span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">Add another location</span>
                  </button>
                </div>

                <p className={`mt-8 text-sm ${muted}`}>
                  Showing <b className="text-slate-900 dark:text-white">{locationResults.length ? `1-${locationResults.length}` : 0}</b> of{" "}
                  <b className="text-slate-900 dark:text-white">{locations.length}</b>
                </p>
              </section>
            </div>
          ) : tab === "Export" ? (
            <div className="grid gap-6 lg:grid-cols-3">
              <section className={`lg:col-span-2 ${card}`}>
                <h2 className="text-xl font-bold sm:text-2xl">Choose what to include</h2>
                <p className={`text-sm ${muted}`}>This process can take several minutes.</p>

                {exportGroups.map(({ name, icon: Icon, items }) => (
                  <fieldset key={name} className="mt-8 min-w-0">
                    <legend className="sr-only">{name}</legend>
                    <div className="flex flex-wrap items-center gap-3">
                      <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${soft}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold">{name}</h3>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${soft}`}>
                        {countSelectedExports(items)} of {items.length} selected
                      </span>
                      <button
                        type="button"
                        onClick={() => selectAllExports(items)}
                        className="ml-auto text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                      >
                        Select all
                      </button>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {items.map((item) => (
                        <label key={item} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium hover:border-blue-300 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-blue-500">
                          <input
                            type="checkbox"
                            checked={selectedExports.includes(item)}
                            onChange={() => toggleExport(item)}
                            className="h-5 w-5 shrink-0 accent-blue-600 dark:accent-blue-500 dark:[color-scheme:dark]"
                          />
                          <span className="min-w-0 break-words">Include {item}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </section>

              <aside className={`self-start lg:sticky lg:top-6 ${card}`}>
                <h2 className="text-xl font-bold">Export summary</h2>
                <p className="mt-6" aria-live="polite">
                  <span className="mr-2 text-5xl font-bold">{exportCount}</span>
                  <span className={`text-sm ${muted}`}>of {allExportItems.length} items selected</span>
                </p>
                <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className="h-full rounded-full bg-blue-600 dark:bg-blue-500" style={{ width: `${(exportCount / allExportItems.length) * 100}%` }} />
                </div>

                <dl className="mt-5 space-y-4 border-b border-slate-200 pb-6 text-sm dark:border-slate-700">
                  {exportGroups.map((group) => (
                    <div key={group.name} className="flex justify-between">
                      <dt className={muted}>{group.name}</dt>
                      <dd className="font-bold">{countSelectedExports(group.items)} / {group.items.length}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 flex items-center gap-3 rounded-xl bg-[#FFF7E8] p-4 text-sm text-[#B54708] dark:bg-[#B54708]/10 dark:text-[#B54708]">
                  <Clock className="h-5 w-5 shrink-0" />
                  This process can take several minutes.
                </p>
                <button
                  type="button"
                  disabled={exportCount === 0}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 py-4 text-sm font-semibold text-white hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Download className="h-5 w-5" /> Export
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedExports([])}
                  className="mt-5 w-full rounded-xl border border-slate-300 py-3 text-sm font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  Clear selection
                </button>
              </aside>
            </div>
          ) : (
            <>
              <section className={card}>
                <div className="grid gap-8 lg:grid-cols-5">
                  <div className="lg:col-span-3">
                    <Header title="Information" subtitle="Contact and legal details">
                      <EditButton label="Edit information" />
                    </Header>
                    <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                      {fields.map((field) =>
                        field ? (
                          <div key={field.label} className="min-w-0">
                            <dt className={`text-xs font-semibold uppercase tracking-wide ${muted}`}>{field.label}</dt>
                            <dd className="mt-1 break-words">
                              {field.href ? <a href={field.href} className={link}>{field.value}</a> : field.value}
                            </dd>
                          </div>
                        ) : (
                          <div key="spacer" className="hidden sm:block" />
                        )
                      )}
                    </dl>
                  </div>

                  <div className={`${card} self-start lg:col-span-2`}>
                    <Header title="Branding" subtitle="Logo and display name">
                      <EditButton label="Edit branding" />
                    </Header>
                    <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl bg-blue-950 p-2 sm:p-4 dark:bg-blue-950/70 dark:ring-1 dark:ring-blue-800">
                      <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-yellow-600 text-lg font-bold text-white">MAB</div>
                      <div className="min-w-[10rem] flex-1 text-sm">
                        <p className="font-bold text-white">MAB Sicherheitsinstitut GmbH</p>
                        <p className="mt-2 text-xs text-yellow-500">Shown on certificates and documents</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl bg-blue-100 p-4 sm:p-6 dark:bg-blue-500/10">
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">Attendance validator</p>
                  <p className="mt-1 break-all">T.S.Ahmad@sicherheitsausbildung-berlin.de</p>
                </div>
              </section>

              <div className="grid gap-6 lg:grid-cols-2">
                <section className={card}>
                  <Header title="Organization Certificates" subtitle="1 active certificate">
                    <button type="button" className={addBtn}><Plus className="h-4 w-4" />Certificate</button>
                  </Header>
                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:p-6 dark:border-slate-800 dark:bg-slate-950/50">
                    <FileRow
                      icon={Award}
                      color="bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
                      name="KN2599_ZG3636"
                      detail="Certuria Certification Germany GmbH"
                    />
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                      <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 dark:border-slate-700 dark:bg-slate-900">
                        <Calendar className={`h-4 w-4 ${muted}`} />
                        18.07.2024 - 17.07.2029
                      </span>
                      <span className="rounded-full bg-green-50 px-3 py-2 font-semibold text-green-700 dark:bg-green-500/15 dark:text-green-400">● Valid</span>
                    </div>
                  </div>
                </section>

                <section className={card}>
                  <Header title="Documents" subtitle="1 document">
                    <button type="button" className={addBtn}><Plus className="h-4 w-4" />Document</button>
                  </Header>
                  <label className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-1 focus-within:ring-2 focus-within:ring-blue-500 dark:border-slate-700 dark:bg-slate-800">
                    <Search className={`h-5 w-5 shrink-0 ${muted}`} />
                    <input
                      type="search"
                      value={documentQuery}
                      onChange={(event) => setDocumentQuery(event.target.value)}
                      placeholder="Search documents..."
                      aria-label="Search documents"
                      className="w-full min-w-0 p-2 bg-transparent outline-none placeholder:text-slate-400 ring-0"
                    />
                  </label>
                  <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:p-6 dark:border-slate-800 dark:bg-slate-950/50">
                    {showDocument ? (
                      <FileRow
                        icon={File}
                        color="bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-400"
                        name="Tragerzertifikat.pdf"
                        detail="- Tragerzertifizierung"
                      />
                    ) : (
                      <p className={`text-center text-sm ${muted}`}>No documents match your search.</p>
                    )}
                  </div>
                </section>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
