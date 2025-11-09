import React from 'react';
import { SlidersHorizontal, Download, Share2, Star, Trash2 } from 'lucide-react';
import type { Model } from '../../types';
import { mockModels } from '../../data/mockData';


interface RightUtilityPanelProps {
    isOpen: boolean;
    currentModel: Model;
    onModelChange: (model: Model) => void;
}

const ModelCard: React.FC<{model: Model, isSelected: boolean, onSelect: () => void}> = ({ model, isSelected, onSelect }) => (
    <button 
        onClick={onSelect}
        className={`w-full p-3 text-left rounded-lg border transition-colors ${isSelected ? 'bg-purple-600/20 border-purple-500' : 'bg-gray-800/50 border-gray-700 hover:bg-gray-800'}`}
    >
        <div className="flex items-center">
            <img src={model.provider.logo} alt={model.provider.name} className="w-6 h-6 mr-3"/>
            <div>
                <p className="font-semibold text-white">{model.name}</p>
                <p className="text-xs text-gray-400">{model.provider.name}</p>
            </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">{model.description}</p>
    </button>
);

export const RightUtilityPanel: React.FC<RightUtilityPanelProps> = ({ isOpen, currentModel, onModelChange }) => {
    if (!isOpen) return null;
    
    const actionButtons = [
        { icon: Download, label: 'Export' },
        { icon: Share2, label: 'Share' },
        { icon: Star, label: 'Pin' },
        { icon: Trash2, label: 'Delete' },
    ];
    
    return (
        <aside className="w-80 bg-gray-900/50 border-l border-gray-800 flex-col p-4 hidden lg:flex">
            <h3 className="text-lg font-semibold text-white mb-4">Model</h3>
            <div className="space-y-3">
                 {mockModels.map(model => (
                    <ModelCard 
                        key={model.id}
                        model={model}
                        isSelected={currentModel.id === model.id}
                        onSelect={() => onModelChange(model)}
                    />
                ))}
            </div>

            <div className="border-t border-gray-800 my-6"></div>

            <h3 className="text-lg font-semibold text-white mb-4">Actions</h3>
            <div className="grid grid-cols-2 gap-3">
                {actionButtons.map(({ icon: Icon, label }) => (
                     <button key={label} className="flex items-center p-2 space-x-2 bg-gray-800/50 rounded-md hover:bg-gray-800 transition-colors">
                        <Icon size={16} className="text-gray-400" />
                        <span className="text-sm text-white">{label}</span>
                    </button>
                ))}
            </div>
        </aside>
    );
};
