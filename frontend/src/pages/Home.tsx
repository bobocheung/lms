import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { courseApi, categoryApi } from '../services/api';
import { 
  BookOpenIcon, 
  UserGroupIcon, 
  AcademicCapIcon, 
  PlayCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const Home: React.FC = () => {
  const { data: featuredCourses } = useQuery('featuredCourses', courseApi.getFeatured);
  const { data: categories } = useQuery('categories', categoryApi.getAll);

  const features = [
    {
      icon: BookOpenIcon,
      title: '全面學習體驗',
      description: '提供數千門課程，涵蓋各種學科和技能等級。'
    },
    {
      icon: UserGroupIcon,
      title: '專業講師團隊',
      description: '向業界專業人士和認證專家學習。'
    },
    {
      icon: AcademicCapIcon,
      title: '靈活學習方式',
      description: '按照自己的節奏學習，24/7 隨時存取課程內容。'
    },
    {
      icon: PlayCircleIcon,
      title: '互動式內容',
      description: '參與影片課程、測驗和實作專案。'
    }
  ];

  const stats = [
    { label: '活躍學生', value: '10,000+' },
    { label: '專業講師', value: '500+' },
    { label: '課程類別', value: '50+' },
    { label: '總課程數', value: '2,000+' }
  ];

  return (
    <div className="bg-paper-texture">
      {/* 英雄區塊 */}
      <div className="relative bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute top-10 left-10 text-6xl opacity-20 animate-bounce">✏️</div>
        <div className="absolute top-20 right-20 text-4xl opacity-30 animate-pulse">📚</div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="title-hand-drawn text-5xl sm:text-6xl md:text-7xl mb-8 decoration-doodle text-white">
              <span className="block">透過學習</span>
              <span className="block">改變你的未來</span>
            </h1>
            <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
              從任何地方存取世界級教育。向業界專家學習，建立實用技能，並透過我們的綜合學習平台推進你的職業生涯。
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/courses"
                className="btn-primary text-lg px-10 py-4 transform hover:scale-105 transition-transform duration-300"
              >
                探索課程
                <ArrowRightIcon className="ml-3 h-6 w-6" />
              </Link>
              <Link
                to="/register"
                className="btn-secondary text-lg px-10 py-4 transform hover:scale-105 transition-transform duration-300"
              >
                立即開始
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 特色區塊 */}
      <div className="py-24 bg-gradient-to-b from-blue-50 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="title-hand-drawn text-4xl sm:text-5xl mb-6 decoration-doodle">
              為什麼選擇我們的平台？
            </h2>
            <p className="text-xl text-blue-800 max-w-3xl mx-auto">
              我們提供你在學習旅程中成功所需的一切
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="icon-hand-drawn h-20 w-20 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-10 w-10 text-blue-700" />
                </div>
                <h3 className="title-hand-drawn text-xl mb-4">{feature.title}</h3>
                <p className="text-amber-800 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 統計區塊 */}
      <div className="py-24 bg-gradient-to-r from-amber-600 to-orange-600 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 text-8xl">📊</div>
          <div className="absolute bottom-10 right-20 text-6xl">🏆</div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center transform hover:scale-110 transition-transform duration-300">
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-lg text-amber-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 精選課程區塊 */}
      {featuredCourses && featuredCourses.length > 0 && (
        <div className="py-24 bg-gradient-to-b from-blue-50 to-blue-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="title-hand-drawn text-4xl sm:text-5xl mb-6 decoration-doodle">
                精選課程
              </h2>
              <p className="text-xl text-blue-800 max-w-3xl mx-auto">
                從我們最受歡迎和高度評價的課程開始
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCourses.slice(0, 6).map((course) => (
                <div key={course.id} className="card hover:shadow-2xl transition-all duration-300 transform hover:-rotate-1 hover:scale-105">
                  <div className="aspect-w-16 aspect-h-9">
                    {course.thumbnail ? (
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-48 object-cover rounded-t-2xl"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-blue-200 to-blue-300 rounded-t-2xl flex items-center justify-center">
                        <BookOpenIcon className="h-16 w-16 text-blue-600" />
                      </div>
                    )}
                  </div>
                  <div className="card-body">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`badge badge-${course.level === 'beginner' ? 'success' : course.level === 'intermediate' ? 'warning' : 'danger'}`}>
                        {course.level === 'beginner' ? '初學者' : course.level === 'intermediate' ? '中級' : '高級'}
                      </span>
                      <span className="text-sm text-blue-700 font-medium">{course.duration} 分鐘</span>
                    </div>
                    <h3 className="title-hand-drawn text-xl mb-4 line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-blue-800 text-sm mb-6 line-clamp-2 leading-relaxed">
                      {course.short_description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-blue-600">
                        ${course.price === 0 ? '免費' : course.price}
                      </span>
                      <Link
                        to={`/courses/${course.id}`}
                        className="text-blue-600 hover:text-blue-700 text-sm font-bold hover:underline"
                      >
                        了解更多 →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-16">
              <Link
                to="/courses"
                className="btn-primary text-lg px-8 py-4 transform hover:rotate-1 transition-transform duration-300"
              >
                查看所有課程
                <ArrowRightIcon className="ml-3 h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 行動召喚區塊 */}
      <div className="py-24 bg-gradient-to-r from-blue-600 to-blue-700 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 left-20 text-7xl">🚀</div>
          <div className="absolute bottom-20 right-20 text-8xl">💡</div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="title-hand-drawn text-4xl sm:text-5xl mb-6 text-white">
            準備開始學習了嗎？
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
            加入數千名已經在改變職業生涯的學習者
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/register"
              className="btn-primary text-lg px-10 py-4 transform hover:scale-105 transition-transform duration-300"
            >
              免費開始
            </Link>
            <Link
              to="/courses"
              className="btn-secondary text-lg px-10 py-4 transform hover:scale-105 transition-transform duration-300"
            >
              瀏覽課程
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
