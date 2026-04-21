import { XCircle, ShieldCheck, Search } from 'lucide-react';

export const ActionItems = () => {
  const actions = [
    {
      icon: XCircle,
      title: 'Do not click',
      description: 'Avoid clicking on suspicious links.',
      color: 'text-red-400',
      bgColor: 'bg-red-600/10',
    },
    {
      icon: ShieldCheck,
      title: 'Report',
      description: 'Report this link to help protect others.',
      color: 'text-green-400',
      bgColor: 'bg-green-600/10',
    },
    {
      icon: Search,
      title: 'Verify',
      description: 'Verify the source through official channels.',
      color: 'text-blue-400',
      bgColor: 'bg-blue-600/10',
    },
  ];

  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold mb-4">What should you do?</h2>
      <div className="grid grid-cols-3 gap-4">
        {actions.map((action) => (
          <div key={action.title} className="flex items-start gap-3">
            <div className={`w-10 h-10 ${action.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
              <action.icon className={`w-5 h-5 ${action.color}`} />
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-1">{action.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                {action.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};