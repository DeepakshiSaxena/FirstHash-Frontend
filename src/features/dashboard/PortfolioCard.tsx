// src/features/dashboard/PortfolioCard.tsx
export const PortfolioCard = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold mb-6">Portfolio Overview</h3>
      <div className="space-y-5">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Total Balance</span>
          <span className="text-xl font-bold">$24,580.00</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Available</span>
          <span className="text-xl font-bold text-green-600">$21,380.00</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Locked</span>
          <span className="text-xl font-bold text-orange-600">$3,200.00</span>
        </div>
      </div>
    </div>
  );