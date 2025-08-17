import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { courseApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { 
  BookOpenIcon, 
  PlayCircleIcon, 
  ClockIcon, 
  UserIcon,
  StarIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum'>('overview');

  const { data: course, isLoading } = useQuery(
    ['course', id],
    () => courseApi.getById(Number(id))
  );

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      toast.error('請登入以註冊此課程');
      return;
    }

    try {
      await courseApi.enroll(Number(id));
      toast.success('成功註冊課程！');
      window.location.reload();
    } catch (error: any) {
      const message = error.response?.data?.message || '註冊課程失敗';
      toast.error(message);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-amber-600"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-center py-12">
        <BookOpenIcon className="mx-auto h-16 w-16 text-amber-400" />
        <h3 className="mt-4 title-hand-drawn text-lg">找不到課程</h3>
        <Link to="/courses" className="btn-primary mt-4">
          瀏覽課程
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Course Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Course Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                <Link to="/courses" className="hover:text-primary-600">Courses</Link>
                <ArrowRightIcon className="h-4 w-4" />
                <span>{typeof course.category === 'string' ? course.category : course.category?.name}</span>
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
              <p className="text-lg text-gray-600 mb-6">{course.description}</p>
              
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <UserIcon className="h-4 w-4 mr-2" />
                  {typeof course.instructor === 'string' ? course.instructor : `${course.instructor?.first_name} ${course.instructor?.last_name}`}
                </div>
                <div className="flex items-center">
                  <ClockIcon className="h-4 w-4 mr-2" />
                  {course.duration} minutes
                </div>
                <div className="flex items-center">
                  <StarIcon className="h-4 w-4 mr-2 text-yellow-400" />
                  {course.average_rating || 0} ({course.enrollment_count || 0} students)
                </div>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="lg:col-span-1">
              <div className="card">
                <div className="card-body">
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-primary-600 mb-2">
                      ${course.price === 0 ? 'Free' : course.price}
                    </div>
                    {course.price === 0 && (
                      <div className="text-sm text-gray-500">No payment required</div>
                    )}
                  </div>

                  <button
                    onClick={handleEnroll}
                    className="btn-primary w-full"
                  >
                    {course.price === 0 ? 'Enroll for Free' : 'Enroll Now'}
                  </button>

                  <div className="border-t border-gray-200 pt-4 mt-6">
                    <h4 className="font-medium text-gray-900 mb-3">This course includes:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                        Multiple lessons
                      </li>
                      <li className="flex items-center">
                        <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                        Downloadable resources
                      </li>
                      <li className="flex items-center">
                        <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                        Certificate of completion
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose max-w-none">
          <h3 className="text-lg font-medium text-gray-900 mb-4">What you'll learn</h3>
          <p className="text-gray-700 leading-relaxed mb-8">
            {course.description}
          </p>

          <h3 className="text-lg font-medium text-gray-900 mb-4">Requirements</h3>
          <ul className="list-disc list-inside text-gray-700 mb-8">
            <li>Basic computer skills</li>
            <li>No prior programming experience required</li>
            <li>Willingness to learn and practice</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
