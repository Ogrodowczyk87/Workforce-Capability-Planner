export const PageHeader = () => (
  <header className="border-b border-line bg-white">
    <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Warehouse planning PoC</p>
      <h1 className="text-3xl font-semibold tracking-normal text-ink">Stow aisle workforce planner</h1>
      <p className="max-w-3xl text-sm leading-6 text-slate-600">
        Import RAWDATA, group package volume into physical aisle blocks, split workload by cycle, and assign available
        stow-trained employees to neighbouring blocks.
      </p>
    </div>
  </header>
);
