import { Card } from "@/components/ui/card";

export default function ProtocolCard() {
  return (
    <Card className="p-4 border-2 border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">EVOS Protocol</h3>
      <ul className="space-y-3 text-sm text-gray-700">
        <li className="flex items-start">
          <span className="mr-2 text-primary">•</span>
          <span>Morning: lock one priority before social media.</span>
        </li>
        <li className="flex items-start">
          <span className="mr-2 text-primary">•</span>
          <span>Midday: log one important decision.</span>
        </li>
        <li className="flex items-start">
          <span className="mr-2 text-primary">•</span>
          <span>Evening: 5-minute recovery reflection.</span>
        </li>
      </ul>
    </Card>
  );
}

