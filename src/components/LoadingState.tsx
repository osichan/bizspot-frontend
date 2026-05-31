import React from 'react';
import { Loader2 } from 'lucide-react';

interface Props {
  message: string;
}

export default function LoadingState({ message }: Props) {
  return (
    <div className="flex items-center gap-2.5 text-sm text-slate-500">
      <Loader2 size={15} className="animate-spin flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
}
