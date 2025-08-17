import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { userApi } from '../services/api';
import { 
  BookOpenIcon, 
  CheckCircleIcon, 
  ClockIcon, 
  ChartBarIcon,
  PlayCircleIcon,
  DocumentTextIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

const Dashboard: React.FC = () => {
  const { data: dashboardData, isLoading } = useQuery('dashboard', userApi.getDashboard);
  const { data: enrollments } = useQuery('enrollments', userApi.getEnrollments);
  const { data: progress } = useQuery('progress', userApi.getProgress);

  const stats = [
    {
      name: '總課程數',
      value: dashboardData?.total_courses || 0,
      icon: BookOpenIcon,
      color: 'bg-gradient-to-br from-blue-400 to-blue-600',
    },
    {
      name: '已完成課程',
      value: dashboardData?.completed_courses || 0,
      icon: CheckCircleIcon,
      color: 'bg-gradient-to-br from-green-400 to-green-600',
    },
    {
      name: '總課程數',
      value: dashboardData?.total_lessons || 0,
      icon: PlayCircleIcon,
      color: 'bg-gradient-to-br from-purple-400 to-purple-600',
    },
    {
      name: '已完成課程',
      value: dashboardData?.completed_lessons || 0,
      icon: AcademicCapIcon,
      color: 'bg-gradient-to-br from-yellow-400 to-yellow-600',
    },
  ];

  const recentActivity = dashboardData?.recent_activity || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 bg-paper-texture min-h-screen p-6">
      {/* 歡迎區塊 */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl shadow-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 text-8xl opacity-20">🎓</div>
        <div className="absolute bottom-0 left-0 text-6xl opacity-20">📚</div>
        <h1 className="title-hand-drawn text-3xl mb-4 text-white decoration-doodle">
          歡迎回來！
        </h1>
        <p className="text-blue-100 text-xl">
          繼續你的學習旅程，發現新技能
        </p>
      </div>

                    {/* 統計網格 */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.name} className="stat-card-hand-drawn transform hover:scale-105 transition-all duration-300">
            <div className="card-body">
              <div className="flex items-center">
                <div className={`icon-hand-drawn h-16 w-16 mr-4 ${stat.color}`}>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <dt className="text-sm font-medium text-blue-700 truncate">
                    {stat.name}
                  </dt>
                  <dd className="text-2xl font-bold text-blue-900">
                    {stat.value}
                  </dd>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 進度概覽 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 當前課程 */}
        <div className="card">
          <div className="card-header">
            <h3 className="title-hand-drawn text-xl">當前課程</h3>
          </div>
          <div className="card-body">
            {enrollments && enrollments.length > 0 ? (
              <div className="space-y-4">
                {enrollments.slice(0, 5).map((enrollment) => (
                  <div key={enrollment.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border-2 border-amber-200">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-amber-900 truncate">
                        {enrollment.course?.title}
                      </h4>
                      <div className="mt-2">
                        <div className="progress-hand-drawn">
                          <div 
                            className="progress-bar-hand-drawn"
                            style={{ width: `${enrollment.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-amber-700 mt-1">
                          進度: {enrollment.progress}%
                        </p>
                      </div>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                      <Link
                        to={`/courses/${enrollment.course_id}`}
                        className="text-amber-600 hover:text-amber-700 text-sm font-bold hover:underline"
                      >
                        繼續
                      </Link>
                    </div>
                  </div>
                ))}
                {enrollments.length > 5 && (
                  <div className="text-center pt-4">
                    <Link
                      to="/dashboard/courses"
                      className="text-amber-600 hover:text-amber-700 text-sm font-bold hover:underline"
                    >
                      查看所有課程
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <BookOpenIcon className="mx-auto h-16 w-16 text-amber-400" />
                <h3 className="mt-4 title-hand-drawn text-lg">還沒有課程</h3>
                <p className="mt-2 text-amber-700">
                  透過註冊第一門課程開始學習。
                </p>
                <div className="mt-6">
                  <Link
                    to="/courses"
                    className="btn-primary"
                  >
                    瀏覽課程
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 最近活動 */}
        <div className="card">
          <div className="card-header">
            <h3 className="title-hand-drawn text-xl">最近活動</h3>
          </div>
          <div className="card-body">
            {recentActivity.length > 0 ? (
              <div className="space-y-4">
                {recentActivity.map((activity: any, index: number) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border-2 border-amber-200">
                    <div className="icon-hand-drawn h-8 w-8 flex-shrink-0">
                      <PlayCircleIcon className="h-4 w-4 text-amber-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-amber-900 font-medium">
                        {activity.description}
                      </p>
                      <p className="text-sm text-amber-600 mt-1">
                        {new Date(activity.created_at).toLocaleDateString('zh-TW')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <ClockIcon className="mx-auto h-16 w-16 text-amber-400" />
                <h3 className="mt-4 title-hand-drawn text-lg">沒有最近活動</h3>
                <p className="mt-2 text-amber-700">
                  開始學習以查看你的活動。
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 快速操作 */}
      <div className="card">
        <div className="card-header">
          <h3 className="title-hand-drawn text-xl">快速操作</h3>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/courses"
              className="group relative bg-white rounded-2xl border-2 border-amber-300 p-6 hover:border-amber-500 hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-rotate-1"
            >
              <div className="flex items-center">
                <div className="icon-hand-drawn h-12 w-12 mr-4">
                  <BookOpenIcon className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-amber-900 group-hover:text-amber-600 transition-colors duration-300">
                    瀏覽課程
                  </h4>
                  <p className="text-sm text-amber-700">
                    發現新課程
                  </p>
                </div>
              </div>
            </Link>

            <Link
              to="/dashboard/courses"
              className="group relative bg-white rounded-2xl border-2 border-amber-300 p-6 hover:border-amber-500 hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:rotate-1"
            >
              <div className="flex items-center">
                <div className="icon-hand-drawn h-12 w-12 mr-4">
                  <PlayCircleIcon className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-amber-900 group-hover:text-green-600 transition-colors duration-300">
                    繼續學習
                  </h4>
                  <p className="text-sm text-amber-700">
                    恢復你的課程
                  </p>
                </div>
              </div>
            </Link>

            <Link
              to="/profile"
              className="group relative bg-white rounded-2xl border-2 border-amber-300 p-6 hover:border-amber-500 hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-rotate-1"
            >
              <div className="flex items-center">
                <div className="icon-hand-drawn h-12 w-12 mr-4">
                  <DocumentTextIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-amber-900 group-hover:text-blue-600 transition-colors duration-300">
                    更新個人資料
                  </h4>
                  <p className="text-sm text-amber-700">
                    管理你的帳戶
                  </p>
                </div>
              </div>
            </Link>

            <Link
              to="/dashboard/settings"
              className="group relative bg-white rounded-2xl border-2 border-amber-300 p-6 hover:border-amber-500 hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:rotate-1"
            >
              <div className="flex items-center">
                <div className="icon-hand-drawn h-12 w-12 mr-4">
                  <ChartBarIcon className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-amber-900 group-hover:text-purple-600 transition-colors duration-300">
                    查看進度
                  </h4>
                  <p className="text-sm text-amber-700">
                    追蹤你的學習
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
