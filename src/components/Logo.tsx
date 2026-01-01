import React from 'react';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
        <span className="text-2xl">🐼</span>
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="text-xl tracking-tight text-primary">WokAndTalk</span>
        </div>
        <span className="text-xs text-muted-foreground">学习中文 • 熊猫等你</span>
      </div>
    </div>
  );
}
