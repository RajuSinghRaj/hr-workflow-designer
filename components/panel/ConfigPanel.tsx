import React, { useEffect, useState } from "react";
import { Node } from "reactflow";
import { useMockApi } from "@/hooks/useMockApi";
import { CustomNodeData, ApiAutomatedAction } from "@/types";
import { Plus, X } from "lucide-react";

interface ConfigPanelProps {
  selectedNode: Node<CustomNodeData> | null;
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
}

function KeyValueEditor({
  value,
  onChange,
}: {
  value?: Record<string, string>;
  onChange: (val: Record<string, string>) => void;
}) {
  const entries = Object.entries(value || {});

  const updateKey = (idx: number, newKey: string) => {
    const newEntries = [...entries];
    newEntries[idx][0] = newKey;
    onChange(Object.fromEntries(newEntries));
  };

  const updateValue = (idx: number, newVal: string) => {
    const newEntries = [...entries];
    newEntries[idx][1] = newVal;
    onChange(Object.fromEntries(newEntries));
  };

  const removeRow = (idx: number) => {
    const newEntries = entries.filter((_, i) => i !== idx);
    onChange(Object.fromEntries(newEntries));
  };

  const addRow = () => {
    onChange(Object.fromEntries([...entries, [`key_${entries.length + 1}`, ""]]));
  };

  return (
    <div className="flex flex-col gap-2">
      {entries.map(([k, v], idx) => (
        <div key={idx} className="flex items-center gap-2">
          <input
            className="w-1/2 px-2 py-1.5 bg-white border border-slate-300 rounded text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800"
            value={k}
            placeholder="Key"
            onChange={(e) => updateKey(idx, e.target.value)}
          />
          <input
            className="w-1/2 px-2 py-1.5 bg-white border border-slate-300 rounded text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800"
            value={v}
            placeholder="Value"
            onChange={(e) => updateValue(idx, e.target.value)}
          />
          <button onClick={() => removeRow(idx)} className="text-slate-400 hover:text-rose-500 transition-colors p-1 rounded-md hover:bg-rose-50"><X size={14}/></button>
        </div>
      ))}
      <button onClick={addRow} className="flex items-center gap-1 text-xs text-blue-600 font-medium hover:text-blue-700 hover:underline w-fit mt-1">
        <Plus size={14} /> Add Field
      </button>
    </div>
  );
}

export default function ConfigPanel({ selectedNode, setNodes }: ConfigPanelProps) {
  const { actions, loadingActions, fetchActions } = useMockApi();
  const [formData, setFormData] = useState<Partial<CustomNodeData>>({});

  useEffect(() => {
    if (selectedNode) {
      setFormData(selectedNode.data);
      if (selectedNode.type === "automated" && actions.length === 0) {
        fetchActions();
      }
    } else {
      setFormData({});
    }
  }, [selectedNode, fetchActions, actions.length]);

  const updateNode = (key: string, value: any) => {
    const updatedData = { ...formData, [key]: value };
    setFormData(updatedData);

    setNodes((nds) =>
      nds.map((n) =>
        n.id === selectedNode?.id ? { ...n, data: updatedData as CustomNodeData } : n
      )
    );
  };

  if (!selectedNode) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400 text-sm italic p-6 text-center border-l border-slate-200">
        Select a node on the canvas to configure its properties.
      </div>
    );
  }

  const InputFieldWrapper = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="flex flex-col gap-1.5 mb-4">
      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  );

  const selectedAction = actions.find(a => a.id === (formData as any).actionId);

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50 border-l border-slate-200 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-200">
        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
        <h2 className="text-lg font-bold text-slate-800">
          {(selectedNode.type || 'Custom').charAt(0).toUpperCase() + (selectedNode.type || 'custom').slice(1)} Node Config
        </h2>
      </div>

      <InputFieldWrapper label="Node Title">
        <input
          type="text"
          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800"
          value={formData.label || ""}
          onChange={(e) => updateNode("label", e.target.value)}
          placeholder="Enter a title"
        />
      </InputFieldWrapper>

      {/* Start Node */}
      {selectedNode.type === "start" && (
        <InputFieldWrapper label="Metadata (Optional)">
          <KeyValueEditor 
             value={(formData as any).metadata} 
             onChange={(val) => updateNode("metadata", val)} 
          />
        </InputFieldWrapper>
      )}

      {/* Task Node */}
      {selectedNode.type === "task" && (
        <>
          <InputFieldWrapper label="Description">
            <textarea
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px] text-slate-800"
              value={(formData as any).description || ""}
              onChange={(e) => updateNode("description", e.target.value)}
              placeholder="Detailed description of the task..."
            />
          </InputFieldWrapper>
          <div className="grid grid-cols-2 gap-4">
            <InputFieldWrapper label="Assignee">
              <input
                type="text"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                value={(formData as any).assignee || ""}
                onChange={(e) => updateNode("assignee", e.target.value)}
                placeholder="e.g. John Doe"
              />
            </InputFieldWrapper>
            <InputFieldWrapper label="Due Date">
              <input
                type="date"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
                value={(formData as any).dueDate || ""}
                onChange={(e) => updateNode("dueDate", e.target.value)}
              />
            </InputFieldWrapper>
          </div>
          <InputFieldWrapper label="Custom Fields (Optional)">
            <KeyValueEditor 
               value={(formData as any).customFields} 
               onChange={(val) => updateNode("customFields", val)} 
            />
          </InputFieldWrapper>
        </>
      )}

      {/* Approval Node */}
      {selectedNode.type === "approval" && (
        <>
          <InputFieldWrapper label="Approver Role">
            <select
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800"
              value={(formData as any).approverRole || ""}
              onChange={(e) => updateNode("approverRole", e.target.value)}
            >
              <option value="">Select Role...</option>
              <option value="Manager">Manager</option>
              <option value="HRBP">HRBP</option>
              <option value="Director">Director</option>
              <option value="VP">VP</option>
            </select>
          </InputFieldWrapper>
          <InputFieldWrapper label="Auto-Approve Threshold">
            <input
              type="number"
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800"
              value={(formData as any).autoApproveThreshold || ""}
              onChange={(e) => updateNode("autoApproveThreshold", Number(e.target.value))}
              placeholder="e.g. 5"
            />
          </InputFieldWrapper>
        </>
      )}

      {/* Automated Node */}
      {selectedNode.type === "automated" && (
        <>
          <InputFieldWrapper label="System Action">
            {loadingActions ? (
              <div className="text-sm text-slate-500 flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></span>
                Loading actions...
              </div>
            ) : (
              <select
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 text-slate-800"
                value={(formData as any).actionId || ""}
                onChange={(e) => {
                  updateNode("actionId", e.target.value);
                  // Reset actionParams when changing action type
                  updateNode("actionParams", {});
                }}
              >
                <option value="">Select Automated Action...</option>
                {actions.map((act) => (
                  <option key={act.id} value={act.id}>
                    {act.label}
                  </option>
                ))}
              </select>
            )}
          </InputFieldWrapper>
          
          {selectedAction && selectedAction.params && selectedAction.params.length > 0 && (
            <div className="mt-4 p-4 bg-purple-50 rounded-lg border border-purple-100">
              <h3 className="text-xs font-bold text-purple-800 uppercase tracking-wide mb-3">Action Parameters</h3>
              {selectedAction.params.map(param => (
                <InputFieldWrapper key={param} label={param}>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded flex-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 text-slate-800"
                    value={(formData as any).actionParams?.[param] || ""}
                    onChange={(e) => {
                      const newParams = { ...((formData as any).actionParams || {}) };
                      newParams[param] = e.target.value;
                      updateNode("actionParams", newParams);
                    }}
                    placeholder={`Enter ${param}...`}
                  />
                </InputFieldWrapper>
              ))}
            </div>
          )}
        </>
      )}

      {/* End Node */}
      {selectedNode.type === "end" && (
        <>
          <InputFieldWrapper label="End Message">
            <input
              type="text"
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 text-slate-800"
              value={(formData as any).endMessage || ""}
              onChange={(e) => updateNode("endMessage", e.target.value)}
              placeholder="e.g. Onboarding Complete"
            />
          </InputFieldWrapper>
          <label className="flex items-center gap-2 cursor-pointer mt-2 group">
            <input
              type="checkbox"
              className="w-4 h-4 rounded text-rose-500 focus:ring-rose-500 border-slate-300"
              checked={(formData as any).isSummary || false}
              onChange={(e) => updateNode("isSummary", e.target.checked)}
            />
            <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">
              Generate Final Summary Report
            </span>
          </label>
        </>
      )}
    </div>
  );
}
