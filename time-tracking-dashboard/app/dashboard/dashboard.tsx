import Profile from '@/app/dashboard/profile'
import TimeTiles from '@/app/dashboard/timetiles'


export default function Dashboard() {
    return (
      <div className="flex items-center bg-[#0F1424] rounded-lg text-white p-6 justify-between">
          <div className="flex flex-col gap-1">
            <Profile/>
            <TimeTiles/>
          </div>
      </div>
    );
  }