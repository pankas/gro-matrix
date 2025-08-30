import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  ChartBarIcon, 
  ChatBubbleLeftRightIcon,
  CogIcon,
  CalendarIcon,
  StarIcon,
  LightBulbIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  MinusIcon
} from '@heroicons/react/24/outline';
import { ArrowTrendingUpIcon } from "@heroicons/react/24/outline";

const EmployeeProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock employee data - in real app this would come from API
  const employeeData = {
    id: id || '1',
    name: 'Sarah Chen',
    role: 'Senior Software Engineer',
    team: 'Platform Team',
    level: 'L4',
    joinDate: '2022-03-15',
    avatar: 'SC',
    currentGroScore: 92,
    previousGroScore: 87,
    trend: 'up',
    
    // Communication Metrics (30% weight)
    communication: {
      score: 89,
      metrics: {
        signalToNoise: 0.78,
        messageClarity: 0.85,
        meetingEfficiency: 0.82,
        responseTime: '2.3 hours',
        collaborationScore: 0.91
      },
      insights: [
        'Excellent at providing context in technical discussions',
        'Quick response times to team inquiries',
        'Could improve meeting agenda preparation'
      ]
    },
    
    // Process Metrics (40% weight)
    process: {
      score: 94,
      metrics: {
        prQuality: 0.92,
        reviewCycleTime: '1.2 days',
        ciCdSuccess: 0.98,
        deploymentFrequency: '3.2/week',
        codeReviewParticipation: 0.89
      },
      insights: [
        'High-quality pull requests with detailed descriptions',
        'Fast review turnaround time',
        'Excellent CI/CD pipeline success rate'
      ]
    },
    
    // Complexity Metrics (30% weight)
    complexity: {
      score: 93,
      metrics: {
        storyPoints: 8.5,
        initiativeWork: 0.75,
        reactiveWork: 0.25,
        businessImpact: 'High',
        technicalDebt: 'Low'
      },
      insights: [
        'Takes on high-complexity features regularly',
        'Good balance of initiative vs. reactive work',
        'Strong focus on business impact'
      ]
    },
    
    // Recent Activity
    recentActivity: [
      { date: '2024-01-15', action: 'Completed high-complexity feature', impact: 'High', type: 'feature' },
      { date: '2024-01-12', action: 'Mentored junior developer', impact: 'Medium', type: 'mentorship' },
      { date: '2024-01-10', action: 'Improved team communication process', impact: 'Medium', type: 'process' },
      { date: '2024-01-08', action: 'Fixed critical production bug', impact: 'High', type: 'bugfix' }
    ],
    
    // Growth Recommendations
    recommendations: [
      'Consider taking on more architectural decisions to increase complexity score',
      'Continue mentoring - it\'s having positive impact on team growth',
      'Document your communication best practices for team knowledge sharing'
    ]
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <ArrowUpIcon className="h-4 w-4 text-green-500" />;
      case 'down':
        return <ArrowDownIcon className="h-4 w-4 text-red-500" />;
      default:
        return <MinusIcon className="h-4 w-4 text-gray-400" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-green-100';
    if (score >= 80) return 'bg-blue-100';
    if (score >= 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center space-x-6">
          <div className={`w-20 h-20 ${getScoreBgColor(employeeData.currentGroScore)} rounded-full flex items-center justify-center`}>
            <span className="text-2xl font-bold text-gray-700">{employeeData.avatar}</span>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">{employeeData.name}</h1>
            <p className="text-lg text-gray-600">{employeeData.role}</p>
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
              <span>{employeeData.team}</span>
              <span>•</span>
              <span>Level {employeeData.level}</span>
              <span>•</span>
              <span>Joined {new Date(employeeData.joinDate).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-gray-900">{employeeData.currentGroScore}</div>
            <div className="flex items-center space-x-2">
              <span className={`text-sm ${getTrendColor(employeeData.trend)}`}>
                {employeeData.currentGroScore > employeeData.previousGroScore ? '+' : ''}
                {employeeData.currentGroScore - employeeData.previousGroScore}
              </span>
              {getTrendIcon(employeeData.trend)}
            </div>
            <div className="text-sm text-gray-500">GRO Score</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', name: 'Overview', icon: ChartBarIcon },
            { id: 'communication', name: 'Communication', icon: ChatBubbleLeftRightIcon },
            { id: 'process', name: 'Process', icon: CogIcon },
            { id: 'complexity', name: 'Complexity', icon: ArrowTrendingUpIcon },
            { id: 'activity', name: 'Activity', icon: CalendarIcon }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">GRO Score Breakdown</h2>
            
            {/* Score Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Communication</h3>
                  <span className="text-sm text-gray-500">30% weight</span>
                </div>
                <div className="text-3xl font-bold text-blue-600">{employeeData.communication.score}</div>
                <div className="mt-2 text-sm text-gray-600">
                  Signal-to-Noise: {employeeData.communication.metrics.signalToNoise}
                </div>
              </div>
              
              <div className="border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Process</h3>
                  <span className="text-sm text-gray-500">40% weight</span>
                </div>
                <div className="text-3xl font-bold text-green-600">{employeeData.process.score}</div>
                <div className="mt-2 text-sm text-gray-600">
                  PR Quality: {employeeData.process.metrics.prQuality}
                </div>
              </div>
              
              <div className="border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Complexity</h3>
                  <span className="text-sm text-gray-500">30% weight</span>
                </div>
                <div className="text-3xl font-bold text-purple-600">{employeeData.complexity.score}</div>
                <div className="mt-2 text-sm text-gray-600">
                  Story Points: {employeeData.complexity.metrics.storyPoints}
                </div>
              </div>
            </div>

            {/* Growth Recommendations */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <LightBulbIcon className="h-5 w-5 text-yellow-500 mr-2" />
                Growth Recommendations
              </h3>
              <div className="space-y-3">
                {employeeData.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <StarIcon className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-700">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'communication' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Communication Metrics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Key Metrics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Signal-to-Noise Ratio</span>
                    <span className="text-lg font-bold text-blue-600">{employeeData.communication.metrics.signalToNoise}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Message Clarity</span>
                    <span className="text-lg font-bold text-blue-600">{employeeData.communication.metrics.messageClarity}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Meeting Efficiency</span>
                    <span className="text-lg font-bold text-blue-600">{employeeData.communication.metrics.meetingEfficiency}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Response Time</span>
                    <span className="text-lg font-bold text-blue-600">{employeeData.communication.metrics.responseTime}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Insights</h3>
                <div className="space-y-3">
                  {employeeData.communication.insights.map((insight, index) => (
                    <div key={index} className="p-3 bg-green-50 border-l-4 border-green-400 rounded-r-lg">
                      <p className="text-sm text-green-800">{insight}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'process' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Process Metrics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Development Process</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">PR Quality Score</span>
                    <span className="text-lg font-bold text-green-600">{employeeData.process.metrics.prQuality}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Review Cycle Time</span>
                    <span className="text-lg font-bold text-green-600">{employeeData.process.metrics.reviewCycleTime}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">CI/CD Success Rate</span>
                    <span className="text-lg font-bold text-green-600">{employeeData.process.metrics.ciCdSuccess}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Deployment Frequency</span>
                    <span className="text-lg font-bold text-green-600">{employeeData.process.metrics.deploymentFrequency}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Process Insights</h3>
                <div className="space-y-3">
                  {employeeData.process.insights.map((insight, index) => (
                    <div key={index} className="p-3 bg-green-50 border-l-4 border-green-400 rounded-r-lg">
                      <p className="text-sm text-green-800">{insight}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'complexity' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Task Complexity & Impact</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Complexity Metrics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Average Story Points</span>
                    <span className="text-lg font-bold text-purple-600">{employeeData.complexity.metrics.storyPoints}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Initiative Work</span>
                    <span className="text-lg font-bold text-purple-600">{employeeData.complexity.metrics.initiativeWork * 100}%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Reactive Work</span>
                    <span className="text-lg font-bold text-purple-600">{employeeData.complexity.metrics.reactiveWork * 100}%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Business Impact</span>
                    <span className="text-lg font-bold text-purple-600">{employeeData.complexity.metrics.businessImpact}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Complexity Insights</h3>
                <div className="space-y-3">
                  {employeeData.complexity.insights.map((insight, index) => (
                    <div key={index} className="p-3 bg-purple-50 border-l-4 border-purple-400 rounded-r-lg">
                      <p className="text-sm text-purple-800">{insight}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Activity</h2>
            
            <div className="space-y-4">
              {employeeData.recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                  <div className={`w-3 h-3 rounded-full ${
                    activity.impact === 'High' ? 'bg-red-500' : 
                    activity.impact === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-500">{activity.date}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      activity.type === 'feature' ? 'bg-blue-100 text-blue-800' :
                      activity.type === 'mentorship' ? 'bg-green-100 text-green-800' :
                      activity.type === 'process' ? 'bg-purple-100 text-purple-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {activity.type}
                    </span>
                    <div className="text-sm text-gray-500 mt-1">{activity.impact} Impact</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeProfile; 