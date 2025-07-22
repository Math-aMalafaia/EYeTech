
"use client";

import { useEffect, useState } from 'react';

function Copyright() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}


export function AppFooter() {
  return (
    <footer className="flex w-full shrink-0 flex-col items-center justify-center gap-2 border-t border-border/50 px-4 py-6 sm:flex-row md:px-6 bg-background">
      <p className="text-xs text-muted-foreground">
        &copy; <Copyright /> Color Vision Insights. Um projeto de design interativo.
      </p>
    </footer>
  );
}
