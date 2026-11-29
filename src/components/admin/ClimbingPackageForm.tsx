"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, ChevronDown, ChevronUp, Save, Eye, EyeOff, AlertTriangle } from "lucide-react";

interface Region { id: string; name: string; slug: string; }
interface Day { dayNumber: number; title: string; description: string; startPoint?: string; endPoint?: string; startAltitude?: number; endAltitude?: number; walkingHours?: string; distance?: string; meals?: string; accommodation?: string; notes?: string; }
interface FAQ { question: string; answer: string; }
interface Dep { date: string; status: string; price?: string; notes?: string; }
interface Equip { item: string; category: string; provided: boolean; }

interface Props {
  regions: Region[];
  initialData?: {
    id: string; title: string; slug: string; regionId?: string; shortDescription?: string; overview?: string;
    heroImage?: string; badge?: string; duration: number; maxAltitude?: number; summitAltitude?: number;
    baseCampAltitude?: number; highCampAltitude?: number; difficulty: string; price?: string; priceUSD?: number;
    groupSizeMin: number; groupSizeMax: number; startPoint?: string; endPoint?: string; bestSeason?: string;
    climbingGrade?: string; permitRequired?: string; highlights: string[]; isFeatured: boolean; isPublished: boolean;
    hasUnverifiedData: boolean; verificationNotes?: string; seoTitle?: string; seoDescription?: string; sortOrder: number;
    itineraryDays: Day[]; inclusions: { item: string }[]; exclusions: { item: string }[];
    faqs: { question: string; answer: string; sortOrder: number }[];
    equipment: Equip[];
    departures: Dep[];
  };
}

const DIFFICULTIES = ["EASY","MODERATE","CHALLENGING","VERY_CHALLENGING","EXTREME"];
const EQ_CATS = ["clothing","footwear","sleeping","climbing","accessories","medical"];

export default function ClimbingPackageForm({ regions, initialData }: Props) {
  const router = useRouter();
  const isEdit = !!initialData?.id;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [activeSection, setActiveSection] = useState("basic");

  /* ── Core fields ── */
  const [title, setTitle] = useState(initialData?.title || "");
  const [regionId, setRegionId] = useState(initialData?.regionId || "");
  const [badge, setBadge] = useState(initialData?.badge || "");
  const [shortDescription, setShortDescription] = useState(initialData?.shortDescription || "");
  const [overview, setOverview] = useState(initialData?.overview || "");
  const [heroImage, setHeroImage] = useState(initialData?.heroImage || "");
  const [duration, setDuration] = useState(initialData?.duration || 14);
  const [maxAlt, setMaxAlt] = useState(initialData?.maxAltitude || "");
  const [summitAlt, setSummitAlt] = useState(initialData?.summitAltitude || "");
  const [bcAlt, setBcAlt] = useState(initialData?.baseCampAltitude || "");
  const [hcAlt, setHcAlt] = useState(initialData?.highCampAltitude || "");
  const [difficulty, setDifficulty] = useState(initialData?.difficulty || "MODERATE");
  const [price, setPrice] = useState(initialData?.price || "");
  const [groupMin, setGroupMin] = useState(initialData?.groupSizeMin || 1);
  const [groupMax, setGroupMax] = useState(initialData?.groupSizeMax || 12);
  const [startPoint, setStartPoint] = useState(initialData?.startPoint || "");
  const [endPoint, setEndPoint] = useState(initialData?.endPoint || "");
  const [bestSeason, setBestSeason] = useState(initialData?.bestSeason || "");
  const [grade, setGrade] = useState(initialData?.climbingGrade || "");
  const [permit, setPermit] = useState(initialData?.permitRequired || "");
  const [highlights, setHighlights] = useState<string[]>(initialData?.highlights || [""]);
  const [isFeatured, setIsFeatured] = useState(initialData?.isFeatured || false);
  const [isPublished, setIsPublished] = useState(initialData?.isPublished || false);
  const [hasUnverified, setHasUnverified] = useState(initialData?.hasUnverifiedData || false);
  const [verificationNotes, setVerificationNotes] = useState(initialData?.verificationNotes || "");
  const [seoTitle, setSeoTitle] = useState(initialData?.seoTitle || "");
  const [seoDesc, setSeoDesc] = useState(initialData?.seoDescription || "");
  const [sortOrder, setSortOrder] = useState(initialData?.sortOrder || 0);

  /* ── Itinerary ── */
  const [days, setDays] = useState<Day[]>(initialData?.itineraryDays?.map(d => ({ ...d, startAltitude: d.startAltitude ?? undefined, endAltitude: d.endAltitude ?? undefined })) || []);
  const [openDay, setOpenDay] = useState<number | null>(null);

  /* ── Inclusions / Exclusions ── */
  const [inclusions, setInclusions] = useState<string[]>(initialData?.inclusions?.map(i => i.item) || [""]);
  const [exclusions, setExclusions] = useState<string[]>(initialData?.exclusions?.map(i => i.item) || [""]);

  /* ── FAQs ── */
  const [faqs, setFaqs] = useState<FAQ[]>(initialData?.faqs?.map(f => ({ question: f.question, answer: f.answer })) || []);

  /* ── Equipment ── */
  const [equipment, setEquipment] = useState<Equip[]>(initialData?.equipment || []);

  /* ── Departures ── */
  const [departures, setDepartures] = useState<Dep[]>(initialData?.departures || []);

  /* ── Helpers ── */
  function addDay() {
    const nextNum = days.length > 0 ? Math.max(...days.map(d => d.dayNumber)) + 1 : 1;
    setDays([...days, { dayNumber: nextNum, title: "", description: "" }]);
    setOpenDay(nextNum);
  }
  function updateDay(idx: number, field: keyof Day, value: any) {
    const copy = [...days]; (copy[idx] as any)[field] = value; setDays(copy);
  }
  function removeDay(idx: number) { setDays(days.filter((_, i) => i !== idx)); }
  function moveDayUp(idx: number) { if (idx === 0) return; const c = [...days]; [c[idx-1], c[idx]] = [c[idx], c[idx-1]]; setDays(c.map((d, i) => ({ ...d, dayNumber: i + 1 }))); }
  function moveDayDown(idx: number) { if (idx >= days.length - 1) return; const c = [...days]; [c[idx], c[idx+1]] = [c[idx+1], c[idx]]; setDays(c.map((d, i) => ({ ...d, dayNumber: i + 1 }))); }

  async function handleSave() {
    setSaving(true); setError("");
    try {
      const payload = {
        title, regionId: regionId || null, badge: badge || null, shortDescription: shortDescription || null,
        overview: overview || null, heroImage: heroImage || null, duration: Number(duration),
        maxAltitude: maxAlt ? Number(maxAlt) : null, summitAltitude: summitAlt ? Number(summitAlt) : null,
        baseCampAltitude: bcAlt ? Number(bcAlt) : null, highCampAltitude: hcAlt ? Number(hcAlt) : null,
        difficulty, price: price || null, groupSizeMin: Number(groupMin), groupSizeMax: Number(groupMax),
        startPoint: startPoint || null, endPoint: endPoint || null, bestSeason: bestSeason || null,
        climbingGrade: grade || null, permitRequired: permit || null,
        highlights: highlights.filter(Boolean), isFeatured, isPublished, isDraft: !isPublished,
        hasUnverifiedData: hasUnverified, verificationNotes: verificationNotes || null,
        seoTitle: seoTitle || null, seoDescription: seoDesc || null, sortOrder: Number(sortOrder),
      };

      let id = initialData?.id;
      if (isEdit) {
        const r = await fetch(`/api/admin/climbing-packages/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (!r.ok) throw new Error(await r.text());
      } else {
        const r = await fetch("/api/admin/climbing-packages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (!r.ok) throw new Error(await r.text());
        const j = await r.json(); id = j.package.id;
      }

      // Save sub-resources
      await Promise.all([
        fetch(`/api/admin/climbing-packages/${id}/itinerary`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ days: days.map(d => ({ ...d, startAltitude: d.startAltitude || null, endAltitude: d.endAltitude || null })) }) }),
        fetch(`/api/admin/climbing-packages/${id}/inclusions`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ inclusions: inclusions.filter(Boolean), exclusions: exclusions.filter(Boolean) }) }),
        fetch(`/api/admin/climbing-packages/${id}/faqs`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ faqs: faqs.filter(f => f.question && f.answer) }) }),
        fetch(`/api/admin/climbing-packages/${id}/departures`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ departures: departures.filter(d => d.date) }) }),
      ]);

      router.push("/admin/climbing");
      router.refresh();
    } catch (e: any) {
      setError(e?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!isEdit || !confirm("Delete this package permanently?")) return;
    await fetch(`/api/admin/climbing-packages/${initialData!.id}`, { method: "DELETE" });
    router.push("/admin/climbing");
  }

  const SECTIONS = ["basic","details","highlights","itinerary","costs","faqs","equipment","departures","seo"];

  return (
    <div className="max-w-5xl">
      {/* Section tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-sand/30 pb-4">
        {SECTIONS.map(s => (
          <button key={s} onClick={() => setActiveSection(s)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${activeSection === s ? "bg-forest text-white" : "bg-cream text-dark/60 hover:bg-sand/30"}`}>
            {s}
          </button>
        ))}
      </div>

      {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">{error}</div>}

      {/* ── BASIC ── */}
      {activeSection === "basic" && (
        <div className="space-y-5">
          <Field label="Title *">
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Island Peak Climbing (6,189m)" className="input" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Region">
              <select value={regionId} onChange={e => setRegionId(e.target.value)} className="input">
                <option value="">— Select region —</option>
                {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
            </Field>
            <Field label="Badge (optional)">
              <input value={badge} onChange={e => setBadge(e.target.value)} placeholder="e.g. Most Popular" className="input" />
            </Field>
          </div>
          <Field label="Short Description (tagline)">
            <input value={shortDescription} onChange={e => setShortDescription(e.target.value)} placeholder="One-line tagline shown on hero" className="input" />
          </Field>
          <Field label="Overview">
            <textarea rows={6} value={overview} onChange={e => setOverview(e.target.value)} placeholder="Full overview of the expedition..." className="input resize-y" />
          </Field>
          <Field label="Hero Image URL">
            <input value={heroImage} onChange={e => setHeroImage(e.target.value)} placeholder="https://..." className="input" />
            {heroImage && <img src={heroImage} alt="preview" className="mt-2 h-32 w-full object-cover rounded-xl" onError={e => (e.currentTarget.style.display = "none")} />}
          </Field>
          <div className="grid grid-cols-3 gap-4">
            <Field label="Published">
              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input type="checkbox" checked={isPublished} onChange={e => setIsPublished(e.target.checked)} className="rounded" />
                <span className="text-sm">{isPublished ? <span className="flex items-center gap-1 text-green-700"><Eye className="h-3.5 w-3.5" /> Published</span> : <span className="flex items-center gap-1 text-dark/40"><EyeOff className="h-3.5 w-3.5" /> Draft</span>}</span>
              </label>
            </Field>
            <Field label="Featured">
              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input type="checkbox" checked={isFeatured} onChange={e => setIsFeatured(e.target.checked)} className="rounded" />
                <span className="text-sm">Featured package</span>
              </label>
            </Field>
            <Field label="Sort Order">
              <input type="number" value={sortOrder} onChange={e => setSortOrder(Number(e.target.value))} className="input" />
            </Field>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <label className="flex items-center gap-2 cursor-pointer mb-3">
              <input type="checkbox" checked={hasUnverified} onChange={e => setHasUnverified(e.target.checked)} className="rounded" />
              <span className="font-medium text-amber-800 flex items-center gap-1.5"><AlertTriangle className="h-4 w-4" /> Has unverified data</span>
            </label>
            {hasUnverified && (
              <textarea rows={2} value={verificationNotes} onChange={e => setVerificationNotes(e.target.value)}
                placeholder="Note what needs verification, e.g. 'Summit altitude conflicts between sources — confirm with NMA'" className="input text-sm" />
            )}
          </div>
        </div>
      )}

      {/* ── DETAILS ── */}
      {activeSection === "details" && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Duration (days) *"><input type="number" value={duration} onChange={e => setDuration(Number(e.target.value))} className="input" /></Field>
            <Field label="Difficulty *">
              <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className="input">
                {DIFFICULTIES.map(d => <option key={d} value={d}>{d.replace(/_/g," ")}</option>)}
              </select>
            </Field>
            <Field label="Max Altitude (m)"><input type="number" value={maxAlt} onChange={e => setMaxAlt(e.target.value)} placeholder="e.g. 6189" className="input" /></Field>
            <Field label="Summit Altitude (m)"><input type="number" value={summitAlt} onChange={e => setSummitAlt(e.target.value)} className="input" /></Field>
            <Field label="Base Camp Altitude (m)"><input type="number" value={bcAlt} onChange={e => setBcAlt(e.target.value)} className="input" /></Field>
            <Field label="High Camp Altitude (m)"><input type="number" value={hcAlt} onChange={e => setHcAlt(e.target.value)} className="input" /></Field>
            <Field label="Group Size Min"><input type="number" value={groupMin} onChange={e => setGroupMin(Number(e.target.value))} className="input" /></Field>
            <Field label="Group Size Max"><input type="number" value={groupMax} onChange={e => setGroupMax(Number(e.target.value))} className="input" /></Field>
            <Field label="Price (display)"><input value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g. $1,999" className="input" /></Field>
            <Field label="Best Season"><input value={bestSeason} onChange={e => setBestSeason(e.target.value)} placeholder="e.g. Mar–May, Sep–Nov" className="input" /></Field>
            <Field label="Start Point"><input value={startPoint} onChange={e => setStartPoint(e.target.value)} placeholder="e.g. Kathmandu" className="input" /></Field>
            <Field label="End Point"><input value={endPoint} onChange={e => setEndPoint(e.target.value)} placeholder="e.g. Kathmandu" className="input" /></Field>
            <Field label="Climbing Grade"><input value={grade} onChange={e => setGrade(e.target.value)} placeholder="e.g. PD, AD" className="input" /></Field>
            <Field label="Permit Required"><input value={permit} onChange={e => setPermit(e.target.value)} placeholder="e.g. NMA Trekking Peak Permit" className="input" /></Field>
          </div>
        </div>
      )}

      {/* ── HIGHLIGHTS ── */}
      {activeSection === "highlights" && (
        <div className="space-y-3">
          <p className="text-sm text-dark/60">Add key highlights shown on the package page (aim for 5–8 points).</p>
          {highlights.map((h, i) => (
            <div key={i} className="flex gap-2">
              <input value={h} onChange={e => { const c=[...highlights]; c[i]=e.target.value; setHighlights(c); }} placeholder={`Highlight ${i+1}`} className="input flex-1" />
              <button onClick={() => setHighlights(highlights.filter((_,j)=>j!==i))} className="p-2 text-dark/30 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
          <button onClick={() => setHighlights([...highlights,""])} className="text-sm text-gold hover:underline flex items-center gap-1"><Plus className="h-3.5 w-3.5" />Add Highlight</button>
        </div>
      )}

      {/* ── ITINERARY ── */}
      {activeSection === "itinerary" && (
        <div className="space-y-3">
          <p className="text-sm text-dark/60">{days.length} days configured. Build a complete day-by-day itinerary.</p>
          {days.map((day, idx) => (
            <div key={idx} className="bg-white border border-sand/30 rounded-xl overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-cream/50" onClick={() => setOpenDay(openDay === day.dayNumber ? null : day.dayNumber)}>
                <div className="w-8 h-8 rounded-full bg-forest text-white flex items-center justify-center text-xs font-bold">{day.dayNumber}</div>
                <input value={day.title} onChange={e => updateDay(idx,"title",e.target.value)} onClick={e=>e.stopPropagation()} placeholder="Day title..." className="flex-1 font-medium text-sm border-none outline-none bg-transparent" />
                <div className="flex items-center gap-1 ml-auto">
                  <button onClick={e=>{e.stopPropagation();moveDayUp(idx)}} className="p-1 hover:text-forest"><ChevronUp className="h-3.5 w-3.5" /></button>
                  <button onClick={e=>{e.stopPropagation();moveDayDown(idx)}} className="p-1 hover:text-forest"><ChevronDown className="h-3.5 w-3.5" /></button>
                  <button onClick={e=>{e.stopPropagation();removeDay(idx)}} className="p-1 text-dark/30 hover:text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
              {openDay === day.dayNumber && (
                <div className="p-4 bg-cream/30 border-t border-sand/20 space-y-3">
                  <Field label="Description *">
                    <textarea rows={4} value={day.description} onChange={e=>updateDay(idx,"description",e.target.value)} placeholder="Detailed day description..." className="input resize-y" />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Start Point"><input value={day.startPoint||""} onChange={e=>updateDay(idx,"startPoint",e.target.value)} className="input" /></Field>
                    <Field label="End Point"><input value={day.endPoint||""} onChange={e=>updateDay(idx,"endPoint",e.target.value)} className="input" /></Field>
                    <Field label="Start Altitude (m)"><input type="number" value={day.startAltitude||""} onChange={e=>updateDay(idx,"startAltitude",e.target.value?Number(e.target.value):undefined)} className="input" /></Field>
                    <Field label="End Altitude (m)"><input type="number" value={day.endAltitude||""} onChange={e=>updateDay(idx,"endAltitude",e.target.value?Number(e.target.value):undefined)} className="input" /></Field>
                    <Field label="Walking Hours"><input value={day.walkingHours||""} onChange={e=>updateDay(idx,"walkingHours",e.target.value)} placeholder="e.g. 5–6 hours" className="input" /></Field>
                    <Field label="Distance"><input value={day.distance||""} onChange={e=>updateDay(idx,"distance",e.target.value)} placeholder="e.g. 12 km" className="input" /></Field>
                    <Field label="Meals"><input value={day.meals||""} onChange={e=>updateDay(idx,"meals",e.target.value)} placeholder="e.g. B/L/D" className="input" /></Field>
                    <Field label="Accommodation"><input value={day.accommodation||""} onChange={e=>updateDay(idx,"accommodation",e.target.value)} placeholder="e.g. Tea-house Lodge" className="input" /></Field>
                  </div>
                  <Field label="Notes / Alerts">
                    <textarea rows={2} value={day.notes||""} onChange={e=>updateDay(idx,"notes",e.target.value)} placeholder="Any special notes or acclimatisation flags..." className="input resize-none" />
                  </Field>
                </div>
              )}
            </div>
          ))}
          <button onClick={addDay} className="btn-secondary text-sm py-2 px-4 flex items-center gap-1.5"><Plus className="h-4 w-4" />Add Day</button>
        </div>
      )}

      {/* ── COSTS ── */}
      {activeSection === "costs" && (
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-forest mb-3">Cost Includes</h3>
            {inclusions.map((inc, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input value={inc} onChange={e=>{const c=[...inclusions];c[i]=e.target.value;setInclusions(c)}} placeholder="Included item..." className="input flex-1 text-sm" />
                <button onClick={()=>setInclusions(inclusions.filter((_,j)=>j!==i))} className="p-2 text-dark/30 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
            <button onClick={()=>setInclusions([...inclusions,""])} className="text-xs text-gold hover:underline flex items-center gap-1 mt-1"><Plus className="h-3 w-3" />Add inclusion</button>
          </div>
          <div>
            <h3 className="font-semibold text-forest mb-3">Cost Excludes</h3>
            {exclusions.map((exc, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input value={exc} onChange={e=>{const c=[...exclusions];c[i]=e.target.value;setExclusions(c)}} placeholder="Excluded item..." className="input flex-1 text-sm" />
                <button onClick={()=>setExclusions(exclusions.filter((_,j)=>j!==i))} className="p-2 text-dark/30 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
            <button onClick={()=>setExclusions([...exclusions,""])} className="text-xs text-gold hover:underline flex items-center gap-1 mt-1"><Plus className="h-3 w-3" />Add exclusion</button>
          </div>
        </div>
      )}

      {/* ── FAQs ── */}
      {activeSection === "faqs" && (
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-cream rounded-xl p-4 border border-sand/30 space-y-3">
              <div className="flex items-start gap-2">
                <div className="flex-1 space-y-2">
                  <input value={faq.question} onChange={e=>{const c=[...faqs];c[i].question=e.target.value;setFaqs(c)}} placeholder="Question..." className="input font-medium" />
                  <textarea rows={3} value={faq.answer} onChange={e=>{const c=[...faqs];c[i].answer=e.target.value;setFaqs(c)}} placeholder="Answer..." className="input resize-none" />
                </div>
                <button onClick={()=>setFaqs(faqs.filter((_,j)=>j!==i))} className="p-2 text-dark/30 hover:text-red-500 mt-1"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          ))}
          <button onClick={()=>setFaqs([...faqs,{question:"",answer:""}])} className="text-sm text-gold hover:underline flex items-center gap-1"><Plus className="h-3.5 w-3.5" />Add FAQ</button>
        </div>
      )}

      {/* ── EQUIPMENT ── */}
      {activeSection === "equipment" && (
        <div className="space-y-4">
          <p className="text-sm text-dark/60">List equipment required. Mark items provided by the agency.</p>
          {equipment.map((eq, i) => (
            <div key={i} className="flex gap-3 items-center">
              <input value={eq.item} onChange={e=>{const c=[...equipment];c[i].item=e.target.value;setEquipment(c)}} placeholder="Item name" className="input flex-1 text-sm" />
              <select value={eq.category} onChange={e=>{const c=[...equipment];c[i].category=e.target.value;setEquipment(c)}} className="input w-32 text-xs">
                {EQ_CATS.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <label className="flex items-center gap-1.5 text-xs whitespace-nowrap">
                <input type="checkbox" checked={eq.provided} onChange={e=>{const c=[...equipment];c[i].provided=e.target.checked;setEquipment(c)}} />
                Provided
              </label>
              <button onClick={()=>setEquipment(equipment.filter((_,j)=>j!==i))} className="p-1.5 text-dark/30 hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
          <button onClick={()=>setEquipment([...equipment,{item:"",category:"climbing",provided:false}])} className="text-sm text-gold hover:underline flex items-center gap-1"><Plus className="h-3.5 w-3.5" />Add Equipment</button>
        </div>
      )}

      {/* ── DEPARTURES ── */}
      {activeSection === "departures" && (
        <div className="space-y-3">
          {departures.map((dep, i) => (
            <div key={i} className="grid grid-cols-4 gap-3 items-center">
              <input value={dep.date} onChange={e=>{const c=[...departures];c[i].date=e.target.value;setDepartures(c)}} placeholder="e.g. October 10, 2025" className="input text-sm" />
              <select value={dep.status} onChange={e=>{const c=[...departures];c[i].status=e.target.value;setDepartures(c)}} className="input text-sm">
                <option value="AVAILABLE">Available</option>
                <option value="LIMITED">Limited</option>
                <option value="FULL">Full</option>
              </select>
              <input value={dep.price||""} onChange={e=>{const c=[...departures];c[i].price=e.target.value;setDepartures(c)}} placeholder="e.g. $1,999 pp" className="input text-sm" />
              <button onClick={()=>setDepartures(departures.filter((_,j)=>j!==i))} className="p-2 text-dark/30 hover:text-red-500 mx-auto"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
          <button onClick={()=>setDepartures([...departures,{date:"",status:"AVAILABLE",price:""}])} className="text-sm text-gold hover:underline flex items-center gap-1"><Plus className="h-3.5 w-3.5" />Add Departure</button>
        </div>
      )}

      {/* ── SEO ── */}
      {activeSection === "seo" && (
        <div className="space-y-4">
          <Field label="SEO Title"><input value={seoTitle} onChange={e=>setSeoTitle(e.target.value)} placeholder="Leave blank to use package title" className="input" /></Field>
          <Field label="Meta Description"><textarea rows={3} value={seoDesc} onChange={e=>setSeoDesc(e.target.value)} placeholder="150–160 character description for search engines" className="input resize-none" /></Field>
          <div className="text-xs text-dark/40">Title length: {(seoTitle||title).length}/60 &nbsp;·&nbsp; Description: {seoDesc.length}/160</div>
        </div>
      )}

      {/* ── Save / Delete bar ── */}
      <div className="flex items-center justify-between mt-10 pt-6 border-t border-sand/30">
        <button onClick={handleSave} disabled={saving || !title}
          className="btn-primary flex items-center gap-2 disabled:opacity-60">
          {saving ? <span className="animate-spin h-4 w-4 rounded-full border-2 border-white border-t-transparent" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving…" : isEdit ? "Save Changes" : "Create Package"}
        </button>
        {isEdit && (
          <button onClick={handleDelete} className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1.5">
            <Trash2 className="h-4 w-4" /> Delete Package
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-dark/50 uppercase tracking-wider mb-1.5">{label}</label>
      {children}
    </div>
  );
}

// Tailwind class — add to globals if not already there via @layer
// .input { @apply w-full px-3 py-2.5 border border-sand/50 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold }
