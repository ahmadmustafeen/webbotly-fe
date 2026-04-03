import {
  UserCircle,
  Briefcase,
  Smile,
  GraduationCap,
  Zap,
  Crown,
} from "lucide-react";
import {
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

interface Step3Props {
  onNext: () => void;
  onBack: () => void;
  selectedPersonalityId: string;
  setSelectedPersonalityId: Dispatch<SetStateAction<string>>;
}

type Personality = {
  _id: string;
  personality?: string;
  name: string;
  description?: string;
  avatar?: string;
};

export function Step3Personality({
  onNext,
  onBack,
  selectedPersonalityId,
  setSelectedPersonalityId,
}: Step3Props) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const [personalities, setPersonalities] = useState<Personality[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getIcon = useMemo(() => {
    return (personalityKey?: string) => {
      switch (personalityKey) {
        case "friendly-sales":
          return UserCircle;
        case "professional":
          return Briefcase;
        case "friendly-assistant":
          return Smile;
        case "expert":
          return GraduationCap;
        case "quick-sales":
          return Zap;
        case "premium":
          return Crown;
        default:
          return UserCircle;
      }
    };
  }, []);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/chatbotPersonality`);
        const json = await res.json().catch(() => []);
        if (Array.isArray(json)) setPersonalities(json);
      } catch {
        setPersonalities([]);
      } finally {
        setIsLoading(false);
      }
    };

    void load();
  }, [API_URL]);

  useEffect(() => {
    if (isLoading) return;
    if (personalities.length === 0) return;
    if (selectedPersonalityId) return;
    setSelectedPersonalityId(personalities[0]._id);
  }, [isLoading, personalities, selectedPersonalityId, setSelectedPersonalityId]);

  return (
    <>
      <div className="mb-5 flex items-center justify-between pt-6 border-t border-slate-200">
        <button
          onClick={onBack}
          className="rounded-lg cursor-pointer border border-slate-200 bg-white px-6 py-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={isLoading || !selectedPersonalityId}
          className="rounded-lg  cursor-pointer bg-[#0B132B] px-6 py-2.5 font-medium text-white transition-colors hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Continue
        </button>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-medium text-slate-900">
            Select Chatbot Personality
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-10">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 p-6 bg-slate-50 animate-pulse"
              />
            ))
          ) : (
            personalities.map((p) => {
              const isSelected = selectedPersonalityId === p._id;
              const Icon = getIcon(p.personality);
              return (
                <div
                  key={p._id}
                  onClick={() => setSelectedPersonalityId(p._id)}
                  className={`relative cursor-pointer rounded-xl border p-6 transition-all ${isSelected
                    ? "border-2 border-[#0B132B] bg-white shadow-sm"
                    : "border-slate-200 bg-white hover:border-[#0B132B]"
                    }`}
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${isSelected
                      ? "bg-[#0B132B] text-white"
                      : "bg-slate-50 text-slate-500"
                      }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mb-2 font-semibold text-slate-900">{p.name}</h3>
                  <p className="mb-4 text-sm text-slate-500">
                    {p.description || "—"}
                  </p>

                  {isSelected ? (
                    <div className="flex items-center gap-2 text-sm font-medium text-[#0B132B]">
                      <div className="h-2 w-2 rounded-full bg-[#0B132B]" />
                      Selected
                    </div>
                  ) : null}
                </div>
              );
            })
          )}
        </div>
      </div>
    </>

  );
}

