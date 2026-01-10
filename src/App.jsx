import React, { useState, useMemo, useEffect } from 'react';
import { Search, Briefcase, Code2, Filter, Users, Rocket, List, Heart, Trash2, Copy, Check, Mail } from 'lucide-react';
import entrevcLogo from './assets/entrevc.png';
import iimaLogo from './assets/iima.svg';
import foundersData from './data/founders.json';
import buildersData from './data/builders.json';
import { Card, Badge, Modal } from './components/UI';

function App() {
  const [activeTab, setActiveTab] = useState('founders');
  const [searchQuery, setSearchQuery] = useState('');

  // Founders Filters
  const [fDomain, setFDomain] = useState('');
  const [fStage, setFStage] = useState('');

  // Wishlist State
  const [savedEmails, setSavedEmails] = useState(() => {
    const saved = localStorage.getItem('catalyst_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    localStorage.setItem('catalyst_wishlist', JSON.stringify(savedEmails));
  }, [savedEmails]);

  const toggleSave = (email) => {
    setSavedEmails(prev =>
      prev.includes(email) ? prev.filter(e => e !== email) : [...prev, email]
    );
  };

  const savedPeople = useMemo(() => {
    const allPeople = [...foundersData, ...buildersData];
    return allPeople.filter(p => savedEmails.includes(p.email));
  }, [savedEmails]);

  const copyEmails = () => {
    const emailString = savedEmails.join(', ');
    navigator.clipboard.writeText(emailString);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Builders Filters
  const [bDomain, setBDomain] = useState('');

  // Extract unique options for filters
  const founderDomains = useMemo(() => [...new Set(foundersData.map(f => f.domain).filter(Boolean))].sort(), []);
  const founderStages = useMemo(() => [...new Set(foundersData.map(f => f.stage).filter(Boolean))].sort(), []);

  const builderDomains = useMemo(() => {
    // functionalDomains might be comma separated or single string
    // Let's assume simplest case or just map unique values
    const all = buildersData.flatMap(b => b.functionalDomains ? b.functionalDomains.split(',').map(s => s.trim()) : []);
    return [...new Set(all)].sort();
  }, []);

  const filteredFounders = useMemo(() => {
    return foundersData.filter(item => {
      const matchSearch = (
        item.startupName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      const matchDomain = fDomain ? item.domain === fDomain : true;
      const matchStage = fStage ? item.stage === fStage : true;
      return matchSearch && matchDomain && matchStage;
    });
  }, [searchQuery, fDomain, fStage]);

  const filteredBuilders = useMemo(() => {
    return buildersData.filter(item => {
      const matchSearch = (
        item.skills.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      // For builders domain, check if the selected domain is in their list
      const matchDomain = bDomain ? (item.functionalDomains && item.functionalDomains.includes(bDomain)) : true;
      return matchSearch && matchDomain;
    });
  }, [searchQuery, bDomain]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                <Rocket size={20} />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
                Catalyst Directory
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="relative flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-blue-700 hover:bg-blue-50 bg-white border border-slate-200 rounded-lg transition-all font-medium text-sm shadow-sm"
              >
                <Heart size={18} className={savedEmails.length > 0 ? "fill-red-500 text-red-500" : "text-slate-400"} />
                <span>My Shortlist</span>
                {savedEmails.length > 0 && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ml-1">
                    {savedEmails.length}
                  </span>
                )}
              </button>
              <div className="h-8 w-px bg-slate-200 mx-2 hidden md:block"></div>
              <div className="flex items-center gap-3">
                <img src={iimaLogo} alt="IIMA Logo" className="h-12 w-auto object-contain" />
                <img src={entrevcLogo} alt="Entrevc Logo" className="h-10 w-auto object-contain" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Tab Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm inline-flex">
            <button
              onClick={() => setActiveTab('founders')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'founders'
                ? 'bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-200'
                : 'text-slate-600 hover:bg-slate-50'
                }`}
            >
              <Users size={18} />
              Founders
            </button>
            <button
              onClick={() => setActiveTab('builders')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'builders'
                ? 'bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-200'
                : 'text-slate-600 hover:bg-slate-50'
                }`}
            >
              <Code2 size={18} />
              Builders
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row gap-4">

            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder={activeTab === 'founders' ? "Search by startup name, desc..." : "Search by skills (e.g. Python)..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4 overflow-x-auto pb-1 md:pb-0">
              {activeTab === 'founders' ? (
                <>
                  <select
                    value={fDomain}
                    onChange={(e) => setFDomain(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:border-blue-500"
                  >
                    <option value="">All Domains</option>
                    {founderDomains.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <select
                    value={fStage}
                    onChange={(e) => setFStage(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:border-blue-500"
                  >
                    <option value="">All Stages</option>
                    {founderStages.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </>
              ) : (
                <select
                  value={bDomain}
                  onChange={(e) => setBDomain(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:border-blue-500"
                >
                  <option value="">All Domains</option>
                  {builderDomains.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              )}
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 text-sm text-slate-500">
          Showing {activeTab === 'founders' ? filteredFounders.length : filteredBuilders.length} {activeTab}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === 'founders' ? (
            filteredFounders.map((item, idx) => (
              <Card
                key={idx}
                type="founder"
                title={item.startupName || "Stealth Startup"}
                subtitle={item.name}
                email={item.email}
                meta={item.stage}
                tags={[...item.functionalNeeds.split(',').filter(Boolean), item.domain].filter(Boolean)}
                isSaved={savedEmails.includes(item.email)}
                onToggleSave={() => toggleSave(item.email)}
                onClick={() => setSelectedItem({ ...item, type: 'founder' })}
              >
                <p className="text-sm text-slate-600 mt-4 mb-4 line-clamp-4">
                  {item.description}
                </p>
                {item.lookingFor && (
                  <div className="text-xs text-slate-500 mt-2 bg-slate-50 p-2 rounded border border-slate-100">
                    <span className="font-semibold text-slate-700">Looking for:</span> {item.lookingFor}
                  </div>
                )}
              </Card>
            ))
          ) : (
            filteredBuilders.map((item, idx) => (
              <Card
                key={idx}
                type="builder"
                title={item.name}
                // subtitle={item.program} // Removed as requested
                email={item.email}
                tags={item.skills ? item.skills.split(',').filter(Boolean) : []}
                isSaved={savedEmails.includes(item.email)}
                onToggleSave={() => toggleSave(item.email)}
                onClick={() => setSelectedItem({ ...item, type: 'builder' })}
              >
                <div className="mt-4 mb-4 space-y-2">
                  {item.functionalDomains && (
                    <div className="text-sm">
                      <span className="text-slate-400 text-xs uppercase tracking-wider font-semibold block mb-1">Expertise</span>
                      <div className="text-slate-700 font-medium">
                        {item.functionalDomains}
                      </div>
                    </div>
                  )}
                  {item.preferredSector && (
                    <div className="text-sm">
                      <span className="text-slate-400 text-xs uppercase tracking-wider font-semibold block mb-1">Interested In</span>
                      <div className="text-slate-600">
                        {item.preferredSector}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-xs text-slate-400 pb-8">
          <p>Professional use only. Please be respectful when contacting others.</p>
        </footer>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={`Your Wishlist (${savedEmails.length})`}
        >
          {savedEmails.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <Heart size={48} className="mx-auto mb-4 text-slate-200" />
              <p>No profiles saved yet.</p>
              <p className="text-sm">Click the star icon on any card to add them here.</p>
            </div>
          ) : (
            <>
              <div className="flex justify-end mb-4">
                <button
                  onClick={copyEmails}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  {isCopied ? <Check size={16} /> : <Copy size={16} />}
                  {isCopied ? 'Copied!' : 'Copy Emails'}
                </button>
              </div>

              <div className="space-y-3">
                {savedPeople.map((person, i) => (
                  <div key={i} className="flex items-start justify-between p-3 rounded-lg border border-slate-100 bg-slate-50">
                    <div className="overflow-hidden">
                      <h4 className="font-medium text-slate-900 truncate">{person.name}</h4>
                      <p className="text-xs text-slate-500 truncate">{person.startupName || "Builder"}</p>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{person.email}</p>
                    </div>
                    <button
                      onClick={() => toggleSave(person.email)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </Modal>

        {/* Detail View Modal */}
        <Modal
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          title={selectedItem?.type === 'founder' ? (selectedItem?.startupName || "Startup Idea") : selectedItem?.name}
        >
          {selectedItem && (
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-lg font-medium text-slate-700">{selectedItem.type === 'founder' ? selectedItem.name : selectedItem.program}</p>
                    <p className="text-sm text-slate-500">{selectedItem.email}</p>
                  </div>
                  <button
                    onClick={() => toggleSave(selectedItem.email)}
                    className="p-2 bg-slate-50 rounded-full hover:bg-slate-100"
                  >
                    <Heart size={20} className={savedEmails.includes(selectedItem.email) ? "fill-red-500 text-red-500" : "text-slate-400"} />
                  </button>
                </div>
              </div>

              {selectedItem.type === 'founder' ? (
                <>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-2">About</h4>
                    <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">
                      {selectedItem.description}
                    </p>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    <Badge className="bg-purple-100 text-purple-800 border-purple-200">{selectedItem.stage}</Badge>
                    <Badge>{selectedItem.domain}</Badge>
                  </div>

                  {selectedItem.lookingFor && (
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                      <h4 className="text-sm font-semibold text-blue-900 mb-1">Looking For</h4>
                      <p className="text-blue-800">{selectedItem.lookingFor}</p>
                    </div>
                  )}

                  {selectedItem.functionalNeeds && (
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-2">Needs Help With</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedItem.functionalNeeds.split(',').filter(Boolean).map((tag, i) => (
                          <Badge key={i}>{tag.trim()}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {selectedItem.skills && (
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedItem.skills.split(',').filter(Boolean).map((tag, i) => (
                          <Badge key={i}>{tag.trim()}</Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedItem.functionalDomains && (
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-2">Functional Expertise</h4>
                      <p className="text-slate-700">{selectedItem.functionalDomains}</p>
                    </div>
                  )}

                  {selectedItem.preferredSector && (
                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                      <h4 className="text-sm font-semibold text-slate-900 mb-1">Interested In</h4>
                      <p className="text-slate-700">{selectedItem.preferredSector}</p>
                    </div>
                  )}
                </>
              )}

              <div className="pt-6 border-t border-slate-100">
                <a
                  href={`mailto:${selectedItem.email}`}
                  className="flex items-center justify-center w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors gap-2"
                >
                  <Mail size={18} />
                  Send Mail
                </a>
              </div>
            </div>
          )}
        </Modal>

      </main>
    </div>
  );
}

export default App;
