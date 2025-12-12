/**
 * Dummy Data Warning Component
 * Shows a warning when dummy data is being displayed instead of API data
 */

export const DummyDataWarning = () => {
  return (
    <div className="mb-6 glass rounded-xl p-6 border border-yellow-400/50 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-sm">
      <div className="flex items-start gap-4">
        <div className="text-3xl flex-shrink-0">⚠️</div>
        <div className="flex-1">
          <h3 className="text-white font-bold text-lg mb-2">Dummy Data Active</h3>
          <p className="text-white/90 text-sm mb-3">
            Please configure your API - this is showing dummy data.
          </p>
          <p className="text-white/80 text-sm">
            Make sure <code className="bg-white/10 px-2 py-1 rounded text-xs">NEXT_PUBLIC_API_URL</code> and <code className="bg-white/10 px-2 py-1 rounded text-xs">NEXT_PUBLIC_PORTFOLIO_SLUG</code> are set in your <code className="bg-white/10 px-2 py-1 rounded text-xs">.env</code> file, or configure your Rails backend API.
          </p>
        </div>
      </div>
    </div>
  );
};

