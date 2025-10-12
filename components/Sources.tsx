import React from 'react';
import { GroundingChunk } from '../types';

interface SourcesProps {
  sources: GroundingChunk[];
}

const LinkIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
);

export const Sources: React.FC<SourcesProps> = ({ sources }) => {
    if (!sources || sources.length === 0) {
        return null;
    }

    return (
        <div className="mt-4 max-w-4xl">
            <h4 className="text-xs font-semibold text-pink-800/80 mb-2 uppercase tracking-wider">Fontes da Web</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* FIX: Handle optional `web` and `web.uri` properties.
                    Render a source only if it has a web property with a valid uri.
                    Use uri as fallback for title. */}
                {sources.map((source, index) => (
                    source.web && source.web.uri && (
                        <a 
                            key={index} 
                            href={source.web.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-start gap-2 text-sm text-pink-700 bg-white/50 hover:bg-white p-2 rounded-md transition-colors duration-200 group border border-pink-100"
                        >
                            <LinkIcon className="h-4 w-4 mt-0.5 flex-shrink-0 text-pink-400 group-hover:text-pink-600 transition-colors" />
                            <span className="truncate group-hover:underline" title={source.web.title ?? source.web.uri}>
                                {source.web.title ?? source.web.uri}
                            </span>
                        </a>
                    )
                ))}
            </div>
        </div>
    );
};
