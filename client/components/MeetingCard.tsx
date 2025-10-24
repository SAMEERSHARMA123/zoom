import { Calendar, Clock, Users, Copy, Play } from "lucide-react";

export interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  participants: number;
  participantNames?: string[];
  meetingLink?: string;
  isUpcoming?: boolean;
}

interface MeetingCardProps {
  meeting: Meeting;
  onJoin?: (meetingId: string) => void;
  onCopyLink?: (link: string) => void;
}

export function MeetingCard({
  meeting,
  onJoin,
  onCopyLink,
}: MeetingCardProps) {
  const handleCopyLink = () => {
    if (meeting.meetingLink && onCopyLink) {
      onCopyLink(meeting.meetingLink);
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-2xl hover:border-blue-500/30 hover:bg-slate-800/60 transition-all duration-300 backdrop-blur">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-2">
            {meeting.title}
          </h3>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Calendar className="w-4 h-4 text-blue-400" />
              {meeting.date}
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Clock className="w-4 h-4 text-blue-400" />
              {meeting.time} • {meeting.duration}
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Users className="w-4 h-4 text-blue-400" />
              {meeting.participants} participant{meeting.participants !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
      </div>

      {/* Participant Avatars */}
      {meeting.participantNames && meeting.participantNames.length > 0 && (
        <div className="mb-4 flex items-center gap-2">
          <div className="flex -space-x-2">
            {meeting.participantNames.slice(0, 3).map((name, index) => (
              <div
                key={index}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white border border-slate-700"
                title={name}
              >
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </div>
            ))}
          </div>
          {meeting.participantNames.length > 3 && (
            <span className="text-xs text-slate-400">
              +{meeting.participantNames.length - 3} more
            </span>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4 border-t border-slate-700/50">
        {meeting.isUpcoming ? (
          <button
            onClick={() => onJoin?.(meeting.id)}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 text-sm"
          >
            <Play className="w-4 h-4" />
            Join Now
          </button>
        ) : (
          <button
            onClick={() => onJoin?.(meeting.id)}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 text-sm"
          >
            <Play className="w-4 h-4" />
            View Recording
          </button>
        )}
        {meeting.meetingLink && (
          <button
            onClick={handleCopyLink}
            className="px-4 py-2 border border-slate-700 hover:border-blue-500/30 hover:bg-slate-800/50 text-slate-300 hover:text-white rounded-lg transition-all duration-200"
          >
            <Copy className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
