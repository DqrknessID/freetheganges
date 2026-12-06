import React from 'react';
import { IndicatorCategory } from '../../types';

interface CategorySelectorProps {
  categories: IndicatorCategory[];
  activeCategory: IndicatorCategory;
  onSelectCategory: (category: IndicatorCategory) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <div className="border-b-2 border-ink overflow-x-auto pt-2.5 pb-3 px-1.5 -mx-1.5" aria-label="Environmental Indicator Categories">
      <div className="flex items-center gap-2.5 py-1 min-w-max">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectCategory(category)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs transition-all focus:outline-none focus:ring-2 focus:ring-brand-cobalt ${
                isActive
                  ? 'bg-brand-emerald text-[#FFFDF8] border-2 border-ink shadow-ink-sm font-semibold'
                  : 'text-text-secondary font-medium hover:text-text-primary hover:bg-surface-elevated border-2 border-transparent'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
};
