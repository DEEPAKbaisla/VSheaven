export default function Loading() {
  return (
    <div className="container mx-auto py-20">
      <div className="animate-pulse space-y-6">
        
        <div className="h-96 bg-gray-200 rounded-xl"></div>

        <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        <div className="h-6 bg-gray-200 rounded w-1/3"></div>

        <div className="h-12 bg-gray-200 rounded w-full"></div>
      </div>
    </div>
  );
}
