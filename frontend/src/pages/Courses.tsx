import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import { courseApi, categoryApi } from '../services/api';
import { 
  BookOpenIcon, 
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';

const Courses: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    level: searchParams.get('level') || '',
    price: searchParams.get('price') || '',
  });

  const { data: courses, isLoading } = useQuery(
    ['courses', filters],
    () => courseApi.getAll({
      page: 1,
      per_page: 20,
      ...filters,
    })
  );

  const { data: categories } = useQuery('categories', categoryApi.getAll);

  const levels = [
    { value: 'beginner', label: '初學者' },
    { value: 'intermediate', label: '中級' },
    { value: 'advanced', label: '高級' },
  ];

  const priceRanges = [
    { value: 'free', label: '免費' },
    { value: 'paid', label: '付費' },
    { value: '0-50', label: '$0 - $50' },
    { value: '50-100', label: '$50 - $100' },
    { value: '100+', label: '$100+' },
  ];

  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
  }, [filters, setSearchParams]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      level: '',
      price: '',
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 bg-paper-texture min-h-screen p-6">
      {/* 標題區塊 */}
      <div className="bg-gradient-to-r from-blue-100 to-blue-200 rounded-3xl shadow-lg border-2 border-blue-300 p-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="title-hand-drawn text-4xl sm:text-5xl mb-4 decoration-doodle">
            瀏覽課程
          </h1>
          <p className="text-xl text-blue-800 max-w-3xl mx-auto">
            發現來自世界各地頂級講師的數千門課程
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* 搜尋和篩選 */}
        <div className="card mb-8">
          <div className="card-body">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              {/* 搜尋 */}
              <div className="lg:col-span-2">
                <label htmlFor="search" className="sr-only">
                  搜尋課程
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MagnifyingGlassIcon className="h-5 w-5 text-blue-600" />
                  </div>
                  <input
                    id="search"
                    type="text"
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    className="input pl-10"
                    placeholder="搜尋課程..."
                  />
                </div>
              </div>

              {/* 類別篩選 */}
              <div>
                <label htmlFor="category" className="sr-only">
                  類別
                </label>
                <select
                  id="category"
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="input"
                >
                  <option value="">所有類別</option>
                  {categories?.map((category) => (
                    <option key={category.id} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* 等級篩選 */}
              <div>
                <label htmlFor="level" className="sr-only">
                  等級
                </label>
                <select
                  id="level"
                  value={filters.level}
                  onChange={(e) => handleFilterChange('level', e.target.value)}
                  className="input"
                >
                  <option value="">所有等級</option>
                  {levels.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* 價格篩選 */}
              <div>
                <label htmlFor="price" className="sr-only">
                  價格
                </label>
                <select
                  id="price"
                  value={filters.price}
                  onChange={(e) => handleFilterChange('price', e.target.value)}
                  className="input"
                >
                  <option value="">所有價格</option>
                  {priceRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 活躍篩選器 */}
            {(filters.category || filters.level || filters.price) && (
              <div className="mt-4 flex items-center space-x-2">
                <span className="text-sm text-blue-700 font-medium">活躍篩選器：</span>
                {filters.category && (
                  <span className="badge badge-info">
                    {categories?.find(c => c.slug === filters.category)?.name}
                    <button
                      onClick={() => handleFilterChange('category', '')}
                      className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-400 hover:bg-blue-200 hover:text-blue-500"
                    >
                      ×
                    </button>
                  </span>
                )}
                {filters.level && (
                  <span className="badge badge-info">
                    {levels.find(l => l.value === filters.level)?.label}
                    <button
                      onClick={() => handleFilterChange('level', '')}
                      className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-400 hover:bg-blue-200 hover:text-blue-500"
                    >
                      ×
                    </button>
                  </span>
                )}
                {filters.price && (
                  <span className="badge badge-info">
                    {priceRanges.find(p => p.value === filters.price)?.label}
                    <button
                      onClick={() => handleFilterChange('price', '')}
                      className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-400 hover:bg-blue-200 hover:text-blue-500"
                    >
                      ×
                    </button>
                  </span>
                )}
                <button
                  onClick={clearFilters}
                  className="text-sm text-blue-600 hover:text-blue-700 font-bold underline"
                >
                  清除全部
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 結果計數 */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-blue-700 font-medium">
            {courses ? `找到 ${courses.pagination?.total || 0} 門課程` : '載入中...'}
          </p>
          <div className="flex items-center space-x-2">
            <AdjustmentsHorizontalIcon className="h-5 w-5 text-blue-600" />
            <span className="text-sm text-blue-700">排序方式：</span>
            <select className="text-sm border-0 bg-transparent text-blue-700 focus:ring-0 font-medium">
              <option value="relevance">相關性</option>
              <option value="newest">最新</option>
              <option value="rating">評分</option>
              <option value="price-low">價格：低到高</option>
              <option value="price-high">價格：高到低</option>
            </select>
          </div>
        </div>

        {/* 課程網格 */}
        {courses && courses.courses && courses.courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.courses.map((course) => (
              <div key={course.id} className="card hover:shadow-2xl transition-all duration-300 transform hover:-rotate-1 hover:scale-105">
                <div className="aspect-w-16 aspect-h-9">
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-48 object-cover rounded-t-2xl"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-amber-200 to-yellow-300 rounded-t-2xl flex items-center justify-center">
                      <BookOpenIcon className="h-16 w-16 text-amber-600" />
                    </div>
                  )}
                </div>
                <div className="card-body">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`badge badge-${course.level === 'beginner' ? 'success' : course.level === 'intermediate' ? 'warning' : 'danger'}`}>
                      {course.level === 'beginner' ? '初學者' : course.level === 'intermediate' ? '中級' : '高級'}
                    </span>
                    <span className="text-sm text-amber-700 font-medium">{course.duration} 分鐘</span>
                  </div>
                  
                  <h3 className="title-hand-drawn text-lg mb-4 line-clamp-2">
                    {course.title}
                  </h3>
                  
                  <p className="text-amber-800 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {course.short_description}
                  </p>
                  
                  {course.instructor && (
                    <p className="text-sm text-blue-600 mb-3 font-medium">
                      講師：{typeof course.instructor === 'string' ? course.instructor : `${course.instructor.first_name} ${course.instructor.last_name}`}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-blue-600">
                      ${course.price === 0 ? '免費' : course.price}
                    </span>
                    <Link
                      to={`/courses/${course.id}`}
                      className="btn-primary text-sm py-2 px-4"
                    >
                      查看課程
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpenIcon className="mx-auto h-16 w-16 text-blue-400" />
            <h3 className="mt-4 title-hand-drawn text-lg">沒有找到課程</h3>
            <p className="mt-2 text-blue-700">
              嘗試調整搜尋或篩選條件。
            </p>
            <div className="mt-6">
              <button
                onClick={clearFilters}
                className="btn-primary"
              >
                清除篩選器
              </button>
            </div>
          </div>
        )}

        {/* 分頁 */}
        {courses && courses.pagination && courses.pagination.last_page > 1 && (
          <div className="mt-8 flex items-center justify-center">
            <nav className="flex items-center space-x-2">
              <button className="px-3 py-2 text-sm font-medium text-blue-600 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                上一頁
              </button>
              {Array.from({ length: courses.pagination.last_page }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    page === courses.pagination.current_page
                      ? 'bg-blue-600 text-white'
                      : 'text-blue-600 bg-white border-2 border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="px-3 py-2 text-sm font-medium text-blue-600 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                下一頁
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
