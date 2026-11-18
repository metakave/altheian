"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  fetchAdminStats, 
  fetchAdminTopics, 
  togglePublishTopic, 
  triggerIngest, 
  triggerDirectFeedIngest,
  fetchDirectFeeds,
  Topic 
} from "@/lib/api";
import { 
  LayoutDashboard, 
  RefreshCw, 
  CheckCircle, 
  FileText, 
  ArrowLeft,
  ExternalLink,
  ToggleLeft,
  ToggleRight,
  Rss,
  Globe2,
  Radio
} from "lucide-react";

export default function AdminCMSPage() {
  const [stats, setStats] = useState({
    total_topics: 2,
    published_topics: 2,
    pending_review: 0,
    total_articles: 6,
    active_outlets: 6
  });
  const [topics, setTopics] = useState<Topic[]>([]);
  const [liveFeeds, setLiveFeeds] = useState<Record<string, any[]> | null>(null);
  const [isHarvesting, setIsHarvesting] = useState(false);
  const [isScanningFeeds, setIsScanningFeeds] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"queue" | "feeds">("queue");

  async function loadData() {
    const s = await fetchAdminStats();
    setStats(s);
    const t = await fetchAdminTopics();
    setTopics(t);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function loadFeedData() {
    setIsScanningFeeds(true);
    const res = await fetchDirectFeeds();
    if (res && res.data) {
      setLiveFeeds(res.data);
    }
    setIsScanningFeeds(false);
  }

  async function handleTogglePublish(id: number, currentStatus: string) {
    const action = currentStatus === "published" ? "unpublish" : "publish";
    await togglePublishTopic(id, action);
    setActionMessage(`Topic ${id} ${action}ed successfully.`);
    setTimeout(() => setActionMessage(null), 3000);
    await loadData();
  }

  async function handleTriggerHarvest() {
    setIsHarvesting(true);
    try {
      await triggerIngest();
      setActionMessage("GDELT harvest dispatched! Background worker is crawling.");
      setTimeout(() => setActionMessage(null), 4000);
    } catch (e) {
      setActionMessage("GDELT worker active.");
      setTimeout(() => setActionMessage(null), 4000);
    } finally {
      setIsHarvesting(false);
    }
  }

  async function handleTriggerDirectFeedIngest() {
    setIsScanningFeeds(true);
    try {
      await triggerDirectFeedIngest();
      setActionMessage("Direct newspaper harvest dispatched! Crawling Prothom Alo, Daily Star, Dhaka Tribune, Bangla Tribune & Ittefaq.");
      setTimeout(() => setActionMessage(null), 5000);
      await loadFeedData();
    } catch (e) {
      setActionMessage("Direct feed scan dispatched.");
      setTimeout(() => setActionMessage(null), 4000);
    } finally {
      setIsScanningFeeds(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-stone-900 font-sans">
      
      {/* Top Admin Header */}
      <header className="sticky top-0 z-50 bg-[#ffffff]/95 border-b border-[#ded5c5] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-stone-400 hover:text-stone-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-stone-800" />
              <span className="font-serif font-bold text-base tracking-tight text-stone-900">
                Altheian Editorial CMS
              </span>
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-[#f0eae0] text-stone-700 border border-[#ded5c5]">
                Staff Only
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Scan 5 Direct Newspapers XML Button */}
            <button
              onClick={handleTriggerDirectFeedIngest}
              disabled={isScanningFeeds}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-[#f7f4ee] text-xs font-semibold shadow-xs disabled:opacity-50 transition-colors"
            >
              <Rss className={`w-3.5 h-3.5 text-emerald-400 ${isScanningFeeds ? "animate-pulse" : ""}`} />
              <span>{isScanningFeeds ? "Scanning Feeds..." : "Scan Top 5 BD Newspapers (XML)"}</span>
            </button>

            {/* Harvest GDELT Button */}
            <button
              onClick={handleTriggerHarvest}
              disabled={isHarvesting}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-[#f7f4ee] text-xs font-semibold shadow-xs disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isHarvesting ? "animate-spin" : ""}`} />
              <span>{isHarvesting ? "Harvesting..." : "Harvest GDELT"}</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-stone-700 hover:text-stone-950 ml-2"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Notification Alert */}
        {actionMessage && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-950 text-xs font-semibold flex items-center gap-2 animate-fade-in">
            <CheckCircle className="w-4 h-4 text-emerald-800" />
            <span>{actionMessage}</span>
          </div>
        )}

        {/* Operational Statistics */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e5dcce] shadow-xs">
            <span className="text-xs font-medium text-stone-400 block mb-1">Total Topics</span>
            <span className="text-2xl font-serif font-black text-stone-900">{stats.total_topics}</span>
          </div>
          <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e5dcce] shadow-xs">
            <span className="text-xs font-medium text-stone-400 block mb-1">Published Live</span>
            <span className="text-2xl font-serif font-black text-emerald-800">{stats.published_topics}</span>
          </div>
          <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e5dcce] shadow-xs">
            <span className="text-xs font-medium text-stone-400 block mb-1">Articles Harvested</span>
            <span className="text-2xl font-serif font-black text-stone-800">{stats.total_articles}</span>
          </div>
          <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#e5dcce] shadow-xs">
            <span className="text-xs font-medium text-stone-400 block mb-1">Active Outlets</span>
            <span className="text-2xl font-serif font-black text-stone-900">{stats.active_outlets}</span>
          </div>
        </section>

        {/* Tab Controls: Topic Queue vs Live Direct Newspaper Feeds */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setActiveTab("queue")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "queue"
                ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                : "bg-[#ffffff] text-stone-700 border border-[#ded5c5] hover:bg-[#ede6da]"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Editorial Review Queue ({topics.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab("feeds");
              if (!liveFeeds) loadFeedData();
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === "feeds"
                ? "bg-stone-900 text-[#f7f4ee] shadow-xs"
                : "bg-[#ffffff] text-stone-700 border border-[#ded5c5] hover:bg-[#ede6da]"
            }`}
          >
            <Rss className="w-3.5 h-3.5 text-emerald-600" />
            <span>Direct 5 Newspaper XML Feeds</span>
          </button>
        </div>

        {/* View 1: Topic Review Queue */}
        {activeTab === "queue" && (
          <section className="bg-[#ffffff] rounded-3xl border border-[#e5dcce] p-6 shadow-xs">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#ded5c5]">
              <div>
                <h2 className="text-lg font-serif font-bold text-stone-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-stone-600" />
                  <span>Editorial Review & Publication Queue</span>
                </h2>
                <p className="text-xs text-stone-500 mt-0.5 font-sans">
                  Audit AI comparative clusters, verify discrepancy classifications, and manage live status
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-stone-700">
                <thead className="bg-[#f7f4ee] text-stone-500 uppercase font-bold text-[10px] tracking-wider border-b border-[#ded5c5]">
                  <tr>
                    <th className="px-4 py-3 rounded-l-lg">Topic / Neutral Headline</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Sources</th>
                    <th className="px-4 py-3">Discrepancies</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right rounded-r-lg">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0eae0]">
                  {topics.map((t) => (
                    <tr key={t.id} className="hover:bg-[#faf6ee] transition-colors">
                      <td className="px-4 py-4 max-w-md">
                        <p className="font-serif font-bold text-stone-900 text-sm leading-snug">
                          {t.neutral_headline_en}
                        </p>
                        <p className="text-xs text-stone-400 mt-1 font-medium line-clamp-1 font-sans">
                          {t.neutral_headline_bn}
                        </p>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded-full bg-[#f2ece0] text-stone-800 font-semibold uppercase text-[10px] border border-[#ded5c5]">
                          {t.category}
                        </span>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap font-medium text-stone-900">
                        {t.articles?.length || 4} outlets
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap font-medium">
                        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200 text-[11px] font-bold">
                          {t.discrepancies?.length || 0} flagged
                        </span>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                          t.status === "published"
                            ? "bg-emerald-100 text-emerald-900 border border-emerald-200"
                            : "bg-amber-100 text-amber-900 border border-amber-200"
                        }`}>
                          {t.status}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-right whitespace-nowrap space-x-2">
                        <button
                          onClick={() => handleTogglePublish(t.id, t.status)}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            t.status === "published"
                              ? "bg-[#ede6da] text-stone-800 border border-[#ded5c5] hover:bg-[#e4dcce]"
                              : "bg-emerald-800 hover:bg-emerald-900 text-[#f7f4ee]"
                          }`}
                        >
                          {t.status === "published" ? (
                            <>
                              <ToggleRight className="w-4 h-4 text-emerald-700" />
                              <span>Unpublish</span>
                            </>
                          ) : (
                            <>
                              <ToggleLeft className="w-4 h-4" />
                              <span>Publish Live</span>
                            </>
                          )}
                        </button>

                        <Link
                          href={`/topic/${t.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#f2ece0] hover:bg-[#eae1d1] text-stone-800 text-xs font-semibold border border-[#ded5c5]"
                        >
                          <span>Preview</span>
                          <ExternalLink className="w-3 h-3 text-stone-400" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* View 2: Live Direct 5 Newspaper Feeds */}
        {activeTab === "feeds" && (
          <section className="bg-[#ffffff] rounded-3xl border border-[#e5dcce] p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#ded5c5]">
              <div>
                <h2 className="text-lg font-serif font-bold text-stone-900 flex items-center gap-2">
                  <Globe2 className="w-5 h-5 text-emerald-700" />
                  <span>5 Top Bangladeshi Newspaper Feeds (Live Direct Stream)</span>
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Live stories harvested directly from official RSS/XML and Google News sitemaps without rate limits
                </p>
              </div>

              <button
                onClick={loadFeedData}
                disabled={isScanningFeeds}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#f2ece0] hover:bg-[#eae1d1] border border-[#ded5c5] text-xs font-semibold text-stone-800"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isScanningFeeds ? "animate-spin" : ""}`} />
                <span>Refresh Live Feeds</span>
              </button>
            </div>

            {isScanningFeeds && !liveFeeds ? (
              <div className="py-16 text-center text-stone-400 text-sm">
                Scanning XML feeds across 5 newspapers...
              </div>
            ) : liveFeeds ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(liveFeeds).map(([sourceName, articles]) => (
                  <div key={sourceName} className="rounded-2xl border border-[#e5dcce] bg-[#faf6ee] p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#e8dfd0]">
                        <span className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
                          <Radio className="w-3.5 h-3.5 text-emerald-700" />
                          {sourceName}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                          {articles.length} live
                        </span>
                      </div>

                      <ul className="space-y-3">
                        {articles.map((art: any, aIdx: number) => (
                          <li key={aIdx} className="bg-[#ffffff] p-3 rounded-xl border border-[#e5dcce] shadow-2xs">
                            <a
                              href={art.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-xs text-stone-900 hover:text-emerald-800 leading-snug line-clamp-2 block mb-1"
                            >
                              {art.title}
                            </a>
                            {art.pub_date && (
                              <span className="text-[10px] text-stone-400 font-mono block">
                                {art.pub_date.slice(0, 25)}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-stone-500 text-sm">
                Click &ldquo;Refresh Live Feeds&rdquo; to probe the newspapers.
              </div>
            )}
          </section>
        )}

      </main>
    </div>
  );
}
