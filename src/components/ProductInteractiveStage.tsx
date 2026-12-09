import { useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';
import type { ProductBlueprint } from '../data/company';

interface ProductInteractiveStageProps {
  product: ProductBlueprint;
  darkSurface?: boolean;
}

type DeviceView = 'desktop' | 'tablet' | 'mobile';

export function ProductInteractiveStage({
  product,
  darkSurface = false,
}: ProductInteractiveStageProps) {
  const [activeTabId, setActiveTabId] = useState(product.previewTabs[0]?.id ?? '');
  const [device, setDevice] = useState<DeviceView>('desktop');

  const activeTab =
    product.previewTabs.find((tab) => tab.id === activeTabId) ?? product.previewTabs[0];

  const shellClass = darkSurface
    ? 'border-white/14 bg-[#171C38] text-white'
    : 'border-[#11152B]/12 bg-white text-[#11152B]';

  const chromeBarClass = darkSurface
    ? 'border-white/10 bg-[#12162E]'
    : 'border-[#11152B]/8 bg-[#F7F7F2]';

  const subtleText = darkSurface ? 'text-white/65' : 'text-[#11152B]/65';
  const rowDivider = darkSurface ? 'divide-white/10 border-white/10' : 'divide-[#11152B]/8 border-[#11152B]/10';

  return (
    <div className="w-full">
      {/* Stage Top Toolbar: Module Tabs + Device Form-Factor Switcher */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={`${product.name} preview modules`}
          className={`inline-flex flex-wrap items-center gap-1 rounded-lg p-1 ${
            darkSurface ? 'bg-white/8' : 'bg-[#11152B]/6'
          }`}
        >
          {product.previewTabs.map((tab) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTabId(tab.id)}
                className={`h-9 whitespace-nowrap rounded-md px-3.5 text-[13px] font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#315BFF] text-white'
                    : darkSurface
                    ? 'text-white/75 hover:bg-white/10 hover:text-white'
                    : 'text-[#11152B]/75 hover:bg-white hover:text-[#11152B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label={`Viewport frame for ${product.name}`}
          className={`inline-flex items-center gap-1 rounded-lg p-1 ${
            darkSurface ? 'bg-white/8' : 'bg-[#11152B]/6'
          }`}
        >
          {(
            [
              { id: 'desktop', label: 'Desktop', icon: Monitor },
              { id: 'tablet', label: 'Tablet', icon: Tablet },
              { id: 'mobile', label: 'Mobile', icon: Smartphone },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = device === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                aria-label={`${label} preview for ${product.name}`}
                onClick={() => setDevice(id)}
                className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 text-[12px] font-semibold transition-colors ${
                  active
                    ? darkSurface
                      ? 'bg-white text-[#11152B]'
                      : 'bg-[#11152B] text-white'
                    : darkSurface
                    ? 'text-white/70 hover:text-white'
                    : 'text-[#11152B]/70 hover:text-[#11152B]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Mockup Frame Container */}
      <div className="flex justify-center">
        <div
          className={`w-full overflow-hidden rounded-2xl border transition-all duration-300 ${shellClass} ${
            device === 'mobile'
              ? 'max-w-[360px]'
              : device === 'tablet'
              ? 'max-w-[580px]'
              : 'max-w-full'
          }`}
        >
          {/* Window Top Chrome */}
          <div
            className={`flex items-center justify-between gap-4 border-b px-4 py-3 ${chromeBarClass}`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-sm"
                style={{ backgroundColor: product.accent }}
                aria-hidden="true"
              />
              <span className="truncate font-display text-[13px] font-bold">
                {product.name}
              </span>
            </div>
            <span className={`shrink-0 font-mono text-[11px] ${subtleText}`}>
              {device === 'mobile' ? 'Mobile View' : device === 'tablet' ? 'Tablet View' : 'Desktop View'}
            </span>
          </div>

          {/* Interactive Interface Body */}
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h4 className="font-display text-[17px] font-bold tracking-tight">
                  {activeTab.panelHeading}
                </h4>
                <p className={`mt-1 text-[13px] ${subtleText}`}>{activeTab.panelNote}</p>
              </div>
              <span
                className="font-mono text-[12px] font-medium"
                style={{ color: darkSurface && product.accent === '#315BFF' ? '#38CFFF' : product.accent }}
              >
                {activeTab.label}
              </span>
            </div>

            {device === 'mobile' ? (
              <div className="mt-5 space-y-3">
                {activeTab.rows.map((row) => (
                  <div
                    key={row.primary}
                    className={`rounded-xl border p-3.5 ${
                      darkSurface
                        ? 'border-white/10 bg-white/4'
                        : 'border-[#11152B]/10 bg-[#F7F7F2]/70'
                    }`}
                  >
                    <p className="text-[14px] font-semibold">{row.primary}</p>
                    <div className={`mt-1.5 flex items-center justify-between text-[12px] ${subtleText}`}>
                      <span>{row.secondary}</span>
                      <span className="font-mono font-medium">{row.state}</span>
                    </div>
                  </div>
                ))}

                <div className={`grid grid-cols-3 gap-2 border-t pt-4 ${rowDivider}`}>
                  {product.mobileHighlights.map((item) => (
                    <div key={item.label}>
                      <p className={`text-[11px] ${subtleText}`}>{item.label}</p>
                      <p className="mt-0.5 text-[12px] font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead>
                    <tr className={`border-b text-[12px] font-semibold ${rowDivider} ${subtleText}`}>
                      {activeTab.columns.map((col) => (
                        <th key={col} className="pb-2.5 pr-4 font-medium">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${rowDivider}`}>
                    {activeTab.rows.map((row) => (
                      <tr key={row.primary}>
                        <td className="py-3.5 pr-4 font-semibold">{row.primary}</td>
                        <td className={`py-3.5 pr-4 ${subtleText}`}>{row.secondary}</td>
                        <td className="py-3.5 pr-4 font-mono text-[12px] font-medium">
                          {row.state}
                        </td>
                        <td className={`py-3.5 font-mono text-[12px] tabular-nums ${subtleText}`}>
                          {row.meta}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className={`mt-3 text-[12px] leading-relaxed ${subtleText}`}>
        {product.architectureNote}
      </p>
    </div>
  );
}
