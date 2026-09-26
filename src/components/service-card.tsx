import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/src/lib/router';
import type { Service } from '@/src/lib/content';

export function ServiceCard({ service }: { service: Service; key?: React.Key }) {
  return (
    <Link
      href={`/services#${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-none border border-[#2A2A2A] bg-[#111111] transition-all duration-300 hover:border-primary"
    >
      {/* Top red accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100 z-10" />

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A1A1A]">
        <img
          src={service.image || '/placeholder.svg'}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 cinematic-img"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-black tracking-[-0.01em] uppercase text-[#F3F3F0] leading-snug [text-wrap:balance]">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-[#9DA3AF]">
          {service.short}
        </p>
        <div className="mt-6 pt-4 border-t border-[#1A1A1A] flex items-center justify-between">
          <span className="font-display text-xs tracking-[0.14em] uppercase font-bold text-primary inline-flex items-center gap-2">
            View Capabilities
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
          </span>
          <span className="font-mono text-[0.6875rem] tracking-[0.18em] text-[#707B8C] uppercase font-semibold">
            A1 COMMERCIAL
          </span>
        </div>
      </div>
    </Link>
  );
}
