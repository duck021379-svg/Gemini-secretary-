export const AppDrawerPanel = () => (
    <div className="grid grid-cols-2 gap-4">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => <div key={i} className="h-24 bg-gray-200 rounded flex items-center justify-center">App {i}</div>)}
    </div>
  );
