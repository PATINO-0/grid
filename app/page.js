// app/page.tsx
export default function Page() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      
      <div className="mx-auto max-w-6xl rounded-xl shadow-2xl overflow-hidden">

        
        <div className="
          grid min-h-[75vh]
          grid-rows-[64px_1fr_64px]
          grid-cols-1
          md:grid-cols-[240px_1fr]
          md:grid-rows-[64px_1fr_64px]
        ">
          
          <header className="bg-yellow-200 md:col-span-2 flex items-center px-4">
            <span className="text-sm font-medium">header</span>
          </header>

          
          <aside className="bg-blue-200 md:row-start-2 md:row-end-3 md:col-start-1 md:col-end-2 flex px-4 py-3">
            <span className="text-sm font-medium">menu</span>
          </aside>

          
          <main className="bg-rose-200 md:row-start-2 md:row-end-3 md:col-start-2 md:col-end-3 p-4">
            <div className="h-full flex flex-col">
              <span className="text-sm font-medium mb-3">content</span>
              <div className="flex-1 rounded-lg border border-rose-300/50 bg-rose-100/30 p-4">
                
              </div>
            </div>
          </main>

          
          <footer className="bg-green-200 md:col-span-2 flex items-center px-4">
            <span className="text-sm font-medium">footer</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
