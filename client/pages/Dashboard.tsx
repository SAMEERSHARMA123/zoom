import { useState } from "react";
import { Plus, LogIn, Calendar, Clock, Users, Video, Zap, TrendingUp } from "lucide-react";
import { DashboardTopBar } from "@/components/DashboardTopBar";
import { MeetingCard, Meeting } from "@/components/MeetingCard";

export default function Dashboard() {
  const userName = "John Doe";
  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: "1",
      title: "Team Standup",
      date: "Today, 2:00 PM",
      time: "2:00 PM",
      duration: "15 min",
      participants: 5,
      participantNames: ["Alice", "Bob", "Charlie", "Diana"],
      meetingLink: "https://vidconf.com/meeting/abc123",
      isUpcoming: true,
    },
    {
      id: "2",
      title: "Product Review",
      date: "Tomorrow, 10:00 AM",
      time: "10:00 AM",
      duration: "45 min",
      participants: 8,
      participantNames: ["Emma", "Frank", "Grace", "Henry"],
      meetingLink: "https://vidconf.com/meeting/def456",
      isUpcoming: true,
    },
    {
      id: "3",
      title: "Client Presentation",
      date: "Jan 15, 3:30 PM",
      time: "3:30 PM",
      duration: "60 min",
      participants: 12,
      participantNames: ["Iris", "Jack", "Kate"],
      meetingLink: "https://vidconf.com/meeting/ghi789",
      isUpcoming: true,
    },
  ]);

  const [recentActivity] = useState([
    {
      id: "1",
      action: "Meeting ended",
      description: "Design Discussion - 1 hour 23 min",
      timestamp: "2 hours ago",
      icon: Video,
    },
    {
      id: "2",
      action: "Meeting started",
      description: "Engineering Sync - 12 participants",
      timestamp: "4 hours ago",
      icon: Zap,
    },
    {
      id: "3",
      action: "Meeting scheduled",
      description: "Q1 Planning - Jan 20, 10:00 AM",
      timestamp: "1 day ago",
      icon: Calendar,
    },
    {
      id: "4",
      action: "Recording available",
      description: "Client Onboarding - 45 minutes",
      timestamp: "2 days ago",
      icon: TrendingUp,
    },
  ]);

  const handleJoinMeeting = (meetingId: string) => {
    console.log("Joining meeting:", meetingId);
    // TODO: Implement meeting join functionality
  };

  const handleCopyLink = (link: string) => {
    navigator.clipboard.writeText(link);
    // TODO: Show toast notification
    console.log("Link copied:", link);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white">
      <DashboardTopBar userName={userName} />

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <section className="mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
              Welcome back, {userName.split(" ")[0]}! 👋
            </h1>
            <p className="text-slate-400 text-lg">
              You have 3 upcoming meetings scheduled this week
            </p>
          </section>

          {/* Action Cards */}
          <section className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Create Meeting */}
              <button className="group p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg hover:shadow-blue-500/50 transition-all duration-300 text-left flex flex-col justify-between min-h-[130px]">
                <div>
                  <Plus className="w-6 h-6 text-white mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-bold text-white mb-1">
                    Create a Meeting
                  </h3>
                </div>
                <p className="text-sm text-blue-100">
                  Start an instant video call
                </p>
              </button>

              {/* Join Meeting */}
              <button className="group p-6 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 hover:border-blue-500/30 rounded-2xl shadow-lg hover:shadow-lg transition-all duration-300 text-left flex flex-col justify-between min-h-[130px]">
                <div>
                  <LogIn className="w-6 h-6 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-bold text-white mb-1">
                    Join a Meeting
                  </h3>
                </div>
                <p className="text-sm text-slate-400">
                  Enter a meeting ID or link
                </p>
              </button>

              {/* Schedule Meeting */}
              <button className="group p-6 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 hover:border-blue-500/30 rounded-2xl shadow-lg hover:shadow-lg transition-all duration-300 text-left flex flex-col justify-between min-h-[130px]">
                <div>
                  <Calendar className="w-6 h-6 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-bold text-white mb-1">
                    Schedule a Meeting
                  </h3>
                </div>
                <p className="text-sm text-slate-400">
                  Plan a meeting for later
                </p>
              </button>
            </div>
          </section>

          {/* Stats Bar */}
          <section className="mb-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Total Participants</p>
                  <p className="text-2xl font-bold text-white">127</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Meeting Hours</p>
                  <p className="text-2xl font-bold text-white">24.5</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                  <Video className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Meetings This Month</p>
                  <p className="text-2xl font-bold text-white">18</p>
                </div>
              </div>
            </div>
          </section>

          {/* Upcoming Meetings Section */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                Upcoming Meetings
              </h2>
              <button className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                View All →
              </button>
            </div>

            {meetings.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {meetings.map((meeting) => (
                  <MeetingCard
                    key={meeting.id}
                    meeting={meeting}
                    onJoin={handleJoinMeeting}
                    onCopyLink={handleCopyLink}
                  />
                ))}
              </div>
            ) : (
              <div className="p-12 bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-2xl text-center">
                <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-lg">
                  No upcoming meetings. Create or schedule one to get started!
                </p>
              </div>
            )}
          </section>

          {/* Recent Activity Section */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">
              Recent Activity
            </h2>

            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const IconComponent = activity.icon;
                return (
                  <div
                    key={activity.id}
                    className="p-4 bg-gradient-to-r from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-xl hover:border-blue-500/30 transition-all duration-300 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium text-sm">
                        {activity.action}
                      </p>
                      <p className="text-slate-400 text-sm">
                        {activity.description}
                      </p>
                    </div>
                    <p className="text-slate-500 text-xs whitespace-nowrap">
                      {activity.timestamp}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
