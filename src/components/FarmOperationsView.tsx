import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Circle,
  IndianRupee,
  MessageSquarePlus,
  Plus,
  Sprout,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { REGIONAL_PEST_ALERTS } from '../data/indianAgriculture';
import type {
  CalendarTask,
  CommunityPost,
  CropPlot,
  FarmExpense,
  FarmerProfile,
} from '../types/cropgpt';

interface FarmOperationsViewProps {
  farmerProfile: FarmerProfile | null;
  tasks: CalendarTask[];
  onUpdateTasks: (tasks: CalendarTask[]) => void;
  plots: CropPlot[];
  onUpdatePlots: (plots: CropPlot[]) => void;
  expenses: FarmExpense[];
  onUpdateExpenses: (expenses: FarmExpense[]) => void;
  posts: CommunityPost[];
  onUpdatePosts: (posts: CommunityPost[]) => void;
}

type OpsTab = 'calendar' | 'plots' | 'expenses' | 'pests' | 'community';

const STAGES: CropPlot['currentStage'][] = [
  'Land Prep',
  'Sowing',
  'Vegetative',
  'Flowering',
  'Grain Filling',
  'Harvest Ready',
];

export function FarmOperationsView({
  farmerProfile,
  tasks,
  onUpdateTasks,
  plots,
  onUpdatePlots,
  expenses,
  onUpdateExpenses,
  posts,
  onUpdatePosts,
}: FarmOperationsViewProps) {
  const [tab, setTab] = useState<OpsTab>('calendar');

  // Task form
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCrop, setTaskCrop] = useState(farmerProfile?.primaryCrop || 'Wheat');
  const [taskDate, setTaskDate] = useState('2026-12-20');
  const [taskCat, setTaskCat] = useState<CalendarTask['category']>('Irrigation');

  // Plot form
  const [plotCrop, setPlotCrop] = useState('');
  const [plotVariety, setPlotVariety] = useState('');
  const [plotAcres, setPlotAcres] = useState('2');
  const [plotSowing, setPlotSowing] = useState('2026-11-20');
  const [plotHarvest, setPlotHarvest] = useState('2027-04-10');

  // Expense form
  const [expType, setExpType] = useState<'Expense' | 'Revenue'>('Expense');
  const [expCat, setExpCat] = useState<FarmExpense['category']>('Fertilizer');
  const [expCrop, setExpCrop] = useState(farmerProfile?.primaryCrop || 'Wheat');
  const [expAmount, setExpAmount] = useState('');
  const [expDesc, setExpDesc] = useState('');

  // Community post form
  const [postTitle, setPostTitle] = useState('');
  const [postCropTag, setPostCropTag] = useState(farmerProfile?.primaryCrop || 'Wheat');
  const [postBody, setPostBody] = useState('');
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  const totalExpense = expenses
    .filter((e) => e.type === 'Expense')
    .reduce((a, b) => a + b.amountInr, 0);
  const totalRevenue = expenses
    .filter((e) => e.type === 'Revenue')
    .reduce((a, b) => a + b.amountInr, 0);
  const netBalance = totalRevenue - totalExpense;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onUpdateTasks([
      {
        id: `t-${Date.now()}`,
        title: taskTitle.trim(),
        crop: taskCrop.trim() || 'General',
        dueDate: taskDate,
        category: taskCat,
        completed: false,
        notes: 'Added from farmer calendar.',
      },
      ...tasks,
    ]);
    setTaskTitle('');
  };

  const handleAddPlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plotCrop.trim()) return;
    onUpdatePlots([
      {
        id: `p-${Date.now()}`,
        cropName: plotCrop.trim(),
        variety: plotVariety.trim() || 'Standard Certified',
        acreage: Number(plotAcres) || 1,
        sowingDate: plotSowing,
        expectedHarvestDate: plotHarvest,
        currentStage: 'Sowing',
        healthStatus: 'Healthy',
        notes: 'Active plot tracking started.',
      },
      ...plots,
    ]);
    setPlotCrop('');
    setPlotVariety('');
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(expAmount);
    if (!amt || amt <= 0) return;
    onUpdateExpenses([
      {
        id: `e-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        type: expType,
        category: expType === 'Revenue' ? 'Harvest Sale' : expCat,
        crop: expCrop.trim() || 'Farm',
        amountInr: amt,
        description: expDesc.trim() || expCat,
      },
      ...expenses,
    ]);
    setExpAmount('');
    setExpDesc('');
  };

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postBody.trim()) return;
    onUpdatePosts([
      {
        id: `c-${Date.now()}`,
        authorName: farmerProfile?.name || 'Local Farmer',
        location: farmerProfile
          ? `${farmerProfile.district}, ${farmerProfile.state}`
          : 'India',
        cropTag: postCropTag.trim() || 'General',
        title: postTitle.trim(),
        body: postBody.trim(),
        createdAt: new Date().toISOString(),
        helpfulCount: 0,
        replies: [],
      },
      ...posts,
    ]);
    setPostTitle('');
    setPostBody('');
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#DDE5D9] pb-5">
        <p className="text-sm font-medium text-[#15803D]">
          Calendar · Growth Tracking · Expenses · Community
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#142018]">
          Farm Operations &amp; Community Hub
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#DDE5D9] pb-4">
        {[
          { id: 'calendar' as const, label: 'Farming Calendar & Reminders' },
          { id: 'plots' as const, label: 'Crop Growth Tracker' },
          { id: 'expenses' as const, label: 'Expense & Revenue Ledger' },
          { id: 'pests' as const, label: 'Pest Outbreak Alerts' },
          { id: 'community' as const, label: 'Farmer Community' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === item.id
                ? 'bg-[#14532D] text-white'
                : 'border border-[#DDE5D9] bg-white text-[#334338] hover:bg-[#EEF2EB]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Calendar & Harvest Reminders */}
      {tab === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddTask}
            className="lg:col-span-4 rounded-2xl border border-[#DDE5D9] bg-white p-5 space-y-3.5"
          >
            <h2 className="font-display text-base font-bold text-[#142018]">
              Add Farming Task / Reminder
            </h2>
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="e.g., Second Urea dose or Harvest prep"
              className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              required
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={taskCrop}
                onChange={(e) => setTaskCrop(e.target.value)}
                placeholder="Crop"
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              />
              <select
                value={taskCat}
                onChange={(e) => setTaskCat(e.target.value as CalendarTask['category'])}
                className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              >
                <option value="Sowing">Sowing</option>
                <option value="Irrigation">Irrigation</option>
                <option value="Fertilizer">Fertilizer</option>
                <option value="Pest Check">Pest Check</option>
                <option value="Harvest">Harvest</option>
              </select>
            </div>
            <input
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
              className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums focus:border-[#15803D] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add to Calendar</span>
            </button>
          </form>

          <div className="lg:col-span-8 space-y-4">
            {/* Harvest Countdown Strip */}
            {plots.length > 0 && (
              <div className="rounded-2xl border border-[#CBE2D0] bg-[#EEF6F0] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm text-[#14532D]">
                  <CalendarDays className="h-4 w-4 shrink-0" />
                  <span>
                    <strong>Upcoming Harvest Reminder:</strong> {plots[0].cropName} (
                    {plots[0].variety}) expected around{' '}
                    <span className="font-mono-nums font-semibold">
                      {plots[0].expectedHarvestDate}
                    </span>
                  </span>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-[#DDE5D9] bg-white divide-y divide-[#EDF1EB]">
              {tasks.map((task) => (
                <div key={task.id} className="p-4 flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateTasks(
                        tasks.map((t) =>
                          t.id === task.id ? { ...t, completed: !t.completed } : t,
                        ),
                      )
                    }
                    className="flex items-start gap-3 text-left cursor-pointer flex-1"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-[#15803D] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="h-5 w-5 text-[#8A9D8F] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          task.completed ? 'line-through text-[#6E8274]' : 'text-[#142018]'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-[#5D7064] mt-0.5">
                        {task.crop} · {task.category} · Due{' '}
                        <span className="font-mono-nums">{task.dueDate}</span>
                      </p>
                      {task.notes && <p className="text-xs text-[#4B5E52] mt-1">{task.notes}</p>}
                    </div>
                  </button>
                  <button
                    type="button"
                    aria-label="Delete task"
                    onClick={() => onUpdateTasks(tasks.filter((t) => t.id !== task.id))}
                    className="p-1.5 text-[#6E8274] hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Crop Growth Tracking */}
      {tab === 'plots' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddPlot}
            className="lg:col-span-4 rounded-2xl border border-[#DDE5D9] bg-white p-5 space-y-3.5"
          >
            <h2 className="font-display text-base font-bold text-[#142018]">
              Track New Crop Plot
            </h2>
            <input
              type="text"
              value={plotCrop}
              onChange={(e) => setPlotCrop(e.target.value)}
              placeholder="Crop Name (e.g., Mustard, Paddy)"
              className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
              required
            />
            <input
              type="text"
              value={plotVariety}
              onChange={(e) => setPlotVariety(e.target.value)}
              placeholder="Seed Variety (e.g., Pusa Basmati 1121)"
              className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm focus:border-[#15803D] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#5D7064] mb-1">Acres</label>
                <input
                  type="number"
                  step="0.5"
                  value={plotAcres}
                  onChange={(e) => setPlotAcres(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-[#5D7064] mb-1">Sowing Date</label>
                <input
                  type="date"
                  value={plotSowing}
                  onChange={(e) => setPlotSowing(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD6C6] px-2 py-2 text-xs font-mono-nums"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-[#5D7064] mb-1">Expected Harvest</label>
              <input
                type="date"
                value={plotHarvest}
                onChange={(e) => setPlotHarvest(e.target.value)}
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              <Sprout className="h-4 w-4" />
              <span>Add Plot</span>
            </button>
          </form>

          <div className="lg:col-span-8 space-y-4">
            {plots.map((plot) => {
              const stageIdx = STAGES.indexOf(plot.currentStage);
              return (
                <div
                  key={plot.id}
                  className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#142018]">
                        {plot.cropName} ({plot.variety})
                      </h3>
                      <p className="text-xs text-[#5D7064]">
                        <span className="font-mono-nums">{plot.acreage} acres</span> · Sown{' '}
                        <span className="font-mono-nums">{plot.sowingDate}</span> · Harvest{' '}
                        <span className="font-mono-nums">{plot.expectedHarvestDate}</span>
                      </p>
                    </div>
                    <select
                      value={plot.healthStatus}
                      onChange={(e) =>
                        onUpdatePlots(
                          plots.map((p) =>
                            p.id === plot.id
                              ? { ...p, healthStatus: e.target.value as CropPlot['healthStatus'] }
                              : p,
                          ),
                        )
                      }
                      className="rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-3 py-1.5 text-xs font-semibold text-[#142018]"
                    >
                      <option value="Healthy">Healthy</option>
                      <option value="Monitor">Monitor</option>
                      <option value="Attention Needed">Attention Needed</option>
                    </select>
                  </div>

                  {/* Interactive Growth Stage Stepper */}
                  <div>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                      {STAGES.map((st, idx) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() =>
                            onUpdatePlots(
                              plots.map((p) => (p.id === plot.id ? { ...p, currentStage: st } : p)),
                            )
                          }
                          className={`rounded-lg py-2 px-2 text-[11px] font-semibold text-center transition-colors cursor-pointer ${
                            idx <= stageIdx
                              ? 'bg-[#14532D] text-white'
                              : 'bg-[#F7F8F5] text-[#5D7064] hover:bg-[#EEF2EB]'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: Farming Expense & Revenue Tracker */}
      {tab === 'expenses' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5">
              <p className="text-xs text-[#5D7064]">Total Input Expenses</p>
              <p className="mt-1 font-mono-nums text-2xl font-bold text-[#142018]">
                ₹{totalExpense.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5">
              <p className="text-xs text-[#5D7064]">Total Harvest Revenue</p>
              <p className="mt-1 font-mono-nums text-2xl font-bold text-[#15803D]">
                ₹{totalRevenue.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DDE5D9] bg-white p-5">
              <p className="text-xs text-[#5D7064]">Net Season Position</p>
              <p
                className={`mt-1 font-mono-nums text-2xl font-bold ${
                  netBalance >= 0 ? 'text-[#15803D]' : 'text-[#B45309]'
                }`}
              >
                {netBalance >= 0 ? '+' : ''}₹{netBalance.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddExpense}
              className="lg:col-span-4 rounded-2xl border border-[#DDE5D9] bg-white p-5 space-y-3.5"
            >
              <h2 className="font-display text-base font-bold text-[#142018]">
                Record Transaction
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {(['Expense', 'Revenue'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setExpType(t)}
                    className={`rounded-lg py-2 text-xs font-semibold cursor-pointer ${
                      expType === t
                        ? 'bg-[#14532D] text-white'
                        : 'border border-[#CBD6C6] bg-[#F7F8F5] text-[#334338]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {expType === 'Expense' && (
                <select
                  value={expCat}
                  onChange={(e) => setExpCat(e.target.value as FarmExpense['category'])}
                  className="w-full rounded-lg border border-[#CBD6C6] bg-white px-3 py-2 text-sm"
                >
                  <option value="Seeds">Seeds</option>
                  <option value="Fertilizer">Fertilizer</option>
                  <option value="Pesticide">Pesticide</option>
                  <option value="Irrigation">Irrigation / Diesel</option>
                  <option value="Labor">Labor</option>
                  <option value="Machinery">Machinery / Tractor</option>
                </select>
              )}
              <input
                type="text"
                value={expCrop}
                onChange={(e) => setExpCrop(e.target.value)}
                placeholder="Crop (e.g., Wheat)"
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm"
              />
              <input
                type="number"
                min="1"
                value={expAmount}
                onChange={(e) => setExpAmount(e.target.value)}
                placeholder="Amount in ₹ INR"
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm font-mono-nums"
                required
              />
              <input
                type="text"
                value={expDesc}
                onChange={(e) => setExpDesc(e.target.value)}
                placeholder="Notes (e.g., 2 bags Urea)"
                className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
              >
                <IndianRupee className="h-4 w-4" />
                <span>Save Entry</span>
              </button>
            </form>

            <div className="lg:col-span-8 rounded-2xl border border-[#DDE5D9] bg-white overflow-hidden">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#F7F8F5] text-[#415346] border-b border-[#DDE5D9]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Category &amp; Note</th>
                    <th className="px-4 py-3 font-semibold">Crop</th>
                    <th className="px-4 py-3 font-semibold text-right">Amount</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF1EB]">
                  {expenses.map((exp) => (
                    <tr key={exp.id}>
                      <td className="px-4 py-3 font-mono-nums text-xs text-[#5D7064]">
                        {exp.date}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#142018]">{exp.category}</p>
                        <p className="text-xs text-[#5D7064]">{exp.description}</p>
                      </td>
                      <td className="px-4 py-3 text-[#415346]">{exp.crop}</td>
                      <td
                        className={`px-4 py-3 text-right font-mono-nums font-bold ${
                          exp.type === 'Revenue' ? 'text-[#15803D]' : 'text-[#142018]'
                        }`}
                      >
                        {exp.type === 'Revenue' ? '+' : '-'}₹
                        {exp.amountInr.toLocaleString('en-IN')}
                      </td>
                      <td className="px-3 py-3 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateExpenses(expenses.filter((x) => x.id !== exp.id))
                          }
                          className="text-[#6E8274] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Pest Outbreak Alerts */}
      {tab === 'pests' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {REGIONAL_PEST_ALERTS.map((alert) => (
            <div
              key={alert.id}
              className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#5D7064]">
                  {alert.state} · {alert.window}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold ${
                    alert.risk === 'High' ? 'text-[#DC2626]' : 'text-[#B45309]'
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  {alert.risk} Risk
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#142018]">
                {alert.crop}: {alert.pest}
              </h3>
              <p className="text-sm text-[#415346] leading-relaxed">{alert.advice}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: Farmer Community */}
      {tab === 'community' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleAddPost}
            className="lg:col-span-4 rounded-2xl border border-[#DDE5D9] bg-white p-5 space-y-3.5"
          >
            <div className="flex items-center gap-2">
              <MessageSquarePlus className="h-4 w-4 text-[#14532D]" />
              <h2 className="font-display text-base font-bold text-[#142018]">
                Share Field Experience
              </h2>
            </div>
            <input
              type="text"
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              placeholder="Headline (e.g., Drip fertigation saved 25% urea)"
              className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm"
              required
            />
            <input
              type="text"
              value={postCropTag}
              onChange={(e) => setPostCropTag(e.target.value)}
              placeholder="Crop Tag"
              className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm"
            />
            <textarea
              rows={4}
              value={postBody}
              onChange={(e) => setPostBody(e.target.value)}
              placeholder="Share what worked on your farm or ask fellow Indian growers..."
              className="w-full rounded-lg border border-[#CBD6C6] px-3 py-2 text-sm"
              required
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534] cursor-pointer"
            >
              Publish Post
            </button>
          </form>

          <div className="lg:col-span-8 space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-2xl border border-[#DDE5D9] bg-white p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#5D7064]">
                      <strong className="text-[#142018]">{post.authorName}</strong> ·{' '}
                      {post.location} · {post.cropTag}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#142018]">
                      {post.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdatePosts(
                        posts.map((p) =>
                          p.id === post.id ? { ...p, helpfulCount: p.helpfulCount + 1 } : p,
                        ),
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer shrink-0"
                  >
                    <ThumbsUp className="h-3.5 w-3.5" />
                    <span className="font-mono-nums">{post.helpfulCount}</span>
                  </button>
                </div>

                <p className="text-sm text-[#334338] leading-relaxed">{post.body}</p>

                {post.replies.length > 0 && (
                  <div className="space-y-2 border-t border-[#EDF1EB] pt-3">
                    {post.replies.map((rep) => (
                      <div key={rep.id} className="rounded-lg bg-[#F7F8F5] px-3.5 py-2 text-xs">
                        <strong className="text-[#142018]">{rep.authorName}:</strong>{' '}
                        <span className="text-[#415346]">{rep.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const txt = (replyText[post.id] || '').trim();
                    if (!txt) return;
                    onUpdatePosts(
                      posts.map((p) =>
                        p.id === post.id
                          ? {
                              ...p,
                              replies: [
                                ...p.replies,
                                {
                                  id: `r-${Date.now()}`,
                                  authorName: farmerProfile?.name || 'Farmer',
                                  text: txt,
                                  createdAt: new Date().toISOString(),
                                },
                              ],
                            }
                          : p,
                      ),
                    );
                    setReplyText((prev) => ({ ...prev, [post.id]: '' }));
                  }}
                  className="flex gap-2 pt-1"
                >
                  <input
                    type="text"
                    value={replyText[post.id] || ''}
                    onChange={(e) =>
                      setReplyText((prev) => ({ ...prev, [post.id]: e.target.value }))
                    }
                    placeholder="Write a helpful reply..."
                    className="flex-1 rounded-lg border border-[#CBD6C6] px-3 py-1.5 text-xs focus:border-[#15803D] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg border border-[#CBD6C6] bg-[#F7F8F5] px-3 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#EEF2EB] cursor-pointer"
                  >
                    Reply
                  </button>
                </form>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
