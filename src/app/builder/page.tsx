'use client';

import { useState, useRef } from 'react';
import { slides } from '@/data/slides';
import { ts } from '@/lib/i18n';
import type { Locale } from '@/types/slide';
import SlideRenderer from '@/components/SlideRenderer';

const categories = ['brand', 'product', 'partnership', 'event', 'contact'] as const;

export default function BuilderPage() {
  const [locale, setLocale] = useState<Locale>('cs');
  const [partnerName, setPartnerName] = useState('');
  const [salesPerson, setSalesPerson] = useState('');
  const [partnerLogoUrl, setPartnerLogoUrl] = useState<string | null>(null);
  const [selectedSlides, setSelectedSlides] = useState<Set<string>>(
    new Set(slides.filter(s => s.defaultEnabled).map(s => s.id))
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{ url: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [previewSlide, setPreviewSlide] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleSlide = (id: string) => {
    const slide = slides.find(s => s.id === id);
    if (slide?.required) return;
    setSelectedSlides(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleFileUpload = async (file: File) => {
    if (file.size > 2 * 1024 * 1024) {
      alert('Max 2MB');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.url) setPartnerLogoUrl(data.url);
    } catch {
      alert('Upload failed');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const handleGenerate = async () => {
    if (!partnerName.trim()) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/presentations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          partnerName: partnerName.trim(),
          partnerLogoUrl,
          locale,
          selectedSlideIds: slides.filter(s => selectedSlides.has(s.id)).sort((a, b) => a.order - b.order).map(s => s.id),
          salesPerson: salesPerson.trim(),
        }),
      });
      const data = await res.json();
      if (data.url) setResult(data);
    } catch {
      alert('Error creating presentation');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyLink = () => {
    if (result?.url) {
      navigator.clipboard.writeText(result.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const bt = (key: string) => ts(locale, `builder.${key}`);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#003DA5] text-white px-4 py-4 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-bold">ENERVIT</h1>
            <p className="text-sm text-white/70">{bt('title')}</p>
          </div>
          {/* Language selector */}
          <div className="flex gap-1 bg-white/10 rounded-lg p-1">
            {(['cs', 'sk', 'en'] as Locale[]).map(l => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${locale === l ? 'bg-white text-[#003DA5]' : 'text-white/80 hover:text-white'}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-8">
        {/* Success state */}
        {result && (
          <div className="mb-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
            <div className="text-4xl mb-3">&#10003;</div>
            <h2 className="text-2xl font-bold text-emerald-800 mb-2">{bt('success_title')}</h2>
            <p className="text-emerald-700 font-mono text-lg mb-4 break-all">{result.url}</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <button onClick={copyLink} className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-700 transition-colors">
                {copied ? bt('copied') : bt('success_copy')}
              </button>
              <a href={result.url} target="_blank" rel="noopener noreferrer" className="bg-white text-emerald-700 border border-emerald-300 px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-50 transition-colors">
                {bt('success_open')}
              </a>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column — settings */}
          <div className="lg:col-span-2 space-y-6">
            {/* Partner info */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{bt('partner_name')}</label>
                  <input
                    type="text"
                    value={partnerName}
                    onChange={e => setPartnerName(e.target.value)}
                    placeholder={bt('partner_name_placeholder')}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{bt('sales_person')}</label>
                  <input
                    type="text"
                    value={salesPerson}
                    onChange={e => setSalesPerson(e.target.value)}
                    placeholder={bt('sales_person_placeholder')}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                  />
                </div>
              </div>

              {/* Logo upload */}
              <label className="block text-sm font-medium text-gray-700 mb-1">{bt('upload_logo')}</label>
              <div
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
                onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                {partnerLogoUrl ? (
                  <div className="flex items-center justify-center gap-4">
                    <img src={partnerLogoUrl} alt="Partner logo" className="h-12 object-contain" />
                    <span className="text-sm text-gray-500">Click to change</span>
                  </div>
                ) : (
                  <p className="text-gray-500">{bt('drop_logo')}</p>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml,image/webp"
                  className="hidden"
                  onChange={e => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file);
                  }}
                />
              </div>
            </div>

            {/* Slide selection */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{bt('select_slides')}</h3>
              {categories.map(cat => {
                const catSlides = slides.filter(s => s.category === cat);
                return (
                  <div key={cat} className="mb-4 last:mb-0">
                    <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                      {bt(`category_${cat}`)}
                    </h4>
                    <div className="space-y-2">
                      {catSlides.map(slide => (
                        <div
                          key={slide.id}
                          className={`flex items-center gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${selectedSlides.has(slide.id) ? 'border-blue-300 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                          onClick={() => toggleSlide(slide.id)}
                        >
                          <input
                            type="checkbox"
                            checked={selectedSlides.has(slide.id)}
                            disabled={slide.required}
                            readOnly
                            className="w-5 h-5 text-blue-600 rounded"
                          />
                          <span className="font-medium text-gray-900 flex-1">
                            {ts(locale, `${slide.titleKey}.title`)}
                          </span>
                          {slide.required && (
                            <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                              {bt('required')}
                            </span>
                          )}
                          <button
                            onClick={e => { e.stopPropagation(); setPreviewSlide(previewSlide === slide.id ? null : slide.id); }}
                            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                          >
                            {bt('preview')}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column — preview + generate */}
          <div className="space-y-6">
            {/* Mini preview */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <h3 className="text-sm font-medium text-gray-500 mb-3">{bt('preview')}</h3>
              <div className="aspect-[16/9] bg-gray-100 rounded-xl overflow-hidden relative">
                {previewSlide ? (
                  <div className="absolute inset-0 transform scale-[0.25] origin-top-left" style={{ width: '400%', height: '400%' }}>
                    <SlideRenderer
                      slideId={previewSlide}
                      locale={locale}
                      partnerLogo={partnerLogoUrl}
                      partnerName={partnerName || 'Partner'}
                      salesPerson={salesPerson}
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                    Click &ldquo;{bt('preview')}&rdquo; on a slide
                  </div>
                )}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="text-sm text-gray-500 mb-1">{bt('select_slides')}</div>
              <div className="text-3xl font-bold text-gray-900 mb-4">{selectedSlides.size} / {slides.length}</div>

              <button
                onClick={handleGenerate}
                disabled={isGenerating || !partnerName.trim()}
                className="w-full bg-[#003DA5] text-white py-3 px-6 rounded-xl font-semibold text-lg hover:bg-[#002d7a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isGenerating ? bt('generating') : bt('generate')}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
