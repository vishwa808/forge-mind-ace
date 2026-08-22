// Add mobile-specific performance flags
if (useIsMobile()) {
  // Disable complex effects on mobile
  reduce = true; // Force reduced motion mode
  // ... (other mobile optimizations)
}