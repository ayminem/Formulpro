import React from 'react';
import { 
  X, 
  History, 
  RotateCcw, 
  GitCommit, 
  CheckCircle, 
  AlertCircle, 
  MessageSquare,
  FileText,
  Calendar,
  UserCheck
} from 'lucide-react';
import { ContentItem } from '../../types/publishing';

interface VersionHistoryModalProps {
  item: ContentItem;
  isOpen: boolean;
  onClose: () => void;
  onRestoreVersion: (itemId: string, version: string) => void;
}

export const VersionHistoryModal: React.FC<VersionHistoryModalProps> = ({
  item,
  isOpen,
  onClose,
  onRestoreVersion
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#05182d] text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-[#00b4d8] font-bold">
              <History className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-[#00b4d8] uppercase tracking-wider">
                Contrôle de Versions & Historique des Révisions
              </span>
              <h3 className="text-base font-bold text-white truncate max-w-md">
                {item.title} (v{item.version})
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Revisions Timeline */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <GitCommit className="w-4 h-4 text-[#0066cc]" />
              <span>Arborescence des Révisions ({item.revisions?.length || 1})</span>
            </h4>

            <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {item.revisions && item.revisions.length > 0 ? (
                item.revisions.map((rev, idx) => {
                  const isCurrent = rev.version === item.version;

                  return (
                    <div key={idx} className="relative">
                      {/* Node circle */}
                      <div className={`absolute -left-6 top-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center bg-white ${
                        isCurrent ? 'border-[#0066cc] text-[#0066cc]' : 'border-slate-300 text-slate-400'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-[#0066cc]' : 'bg-slate-300'}`} />
                      </div>

                      {/* Revision Box */}
                      <div className={`p-4 rounded-xl border ${
                        isCurrent ? 'bg-blue-50/50 border-blue-200' : 'bg-white border-slate-200'
                      }`}>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                              v{rev.version}
                            </span>
                            {isCurrent && (
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                                Version Active
                              </span>
                            )}
                            <span className="text-[11px] font-semibold text-slate-400">
                              {new Date(rev.createdAt).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })}
                            </span>
                          </div>

                          {!isCurrent && (
                            <button
                              type="button"
                              onClick={() => onRestoreVersion(item.id, rev.version)}
                              className="px-2.5 py-1 text-xs font-bold text-slate-700 hover:text-[#0066cc] bg-white border border-slate-200 hover:border-blue-300 rounded-lg flex items-center gap-1 transition-colors shadow-2xs"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Restaurer</span>
                            </button>
                          )}
                        </div>

                        <p className="text-xs text-slate-700 font-medium">
                          {rev.summary}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          Auteur : {rev.author} &bull; Statut : <strong className="uppercase">{rev.status}</strong>
                        </p>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-slate-500">Aucune révision antérieure enregistrée.</p>
              )}
            </div>
          </div>

          {/* Expert Review Feedback Log */}
          {item.reviewComments && item.reviewComments.length > 0 && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-amber-500" />
                <span>Rapports d'évaluation experte associés</span>
              </h4>

              <div className="space-y-2">
                {item.reviewComments.map((comm) => (
                  <div key={comm.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-[#0066cc]" />
                        <span>{comm.authorName} ({comm.authorRole})</span>
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        comm.type === 'approval' ? 'bg-emerald-100 text-emerald-800' :
                        comm.type === 'correction' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {comm.type}
                      </span>
                    </div>
                    <p className="text-slate-700 pl-5 leading-relaxed">{comm.comment}</p>
                    <p className="text-[10px] text-slate-400 pl-5">{new Date(comm.createdAt).toLocaleString('fr-FR')}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Fermer
          </button>
        </div>

      </div>
    </div>
  );
};
