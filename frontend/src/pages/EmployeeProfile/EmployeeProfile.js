"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const react_router_dom_1 = require("react-router-dom");
const outline_1 = require("@heroicons/react/24/outline");
const outline_2 = require("@heroicons/react/24/outline");
const EmployeeProfile = () => {
    const { id } = (0, react_router_dom_1.useParams)();
    const [activeTab, setActiveTab] = (0, react_1.useState)('overview');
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
    const getTrendIcon = (trend) => {
        switch (trend) {
            case 'up':
                return react_1.default.createElement(outline_1.ArrowUpIcon, { className: "h-4 w-4 text-green-500" });
            case 'down':
                return react_1.default.createElement(outline_1.ArrowDownIcon, { className: "h-4 w-4 text-red-500" });
            default:
                return react_1.default.createElement(outline_1.MinusIcon, { className: "h-4 w-4 text-gray-400" });
        }
    };
    const getTrendColor = (trend) => {
        switch (trend) {
            case 'up':
                return 'text-green-600';
            case 'down':
                return 'text-red-600';
            default:
                return 'text-gray-600';
        }
    };
    const getScoreColor = (score) => {
        if (score >= 90)
            return 'text-green-600';
        if (score >= 80)
            return 'text-blue-600';
        if (score >= 70)
            return 'text-yellow-600';
        return 'text-red-600';
    };
    const getScoreBgColor = (score) => {
        if (score >= 90)
            return 'bg-green-100';
        if (score >= 80)
            return 'bg-blue-100';
        if (score >= 70)
            return 'bg-yellow-100';
        return 'bg-red-100';
    };
    return (react_1.default.createElement("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" },
        react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6 mb-6" },
            react_1.default.createElement("div", { className: "flex items-center space-x-6" },
                react_1.default.createElement("div", { className: `w-20 h-20 ${getScoreBgColor(employeeData.currentGroScore)} rounded-full flex items-center justify-center` },
                    react_1.default.createElement("span", { className: "text-2xl font-bold text-gray-700" }, employeeData.avatar)),
                react_1.default.createElement("div", { className: "flex-1" },
                    react_1.default.createElement("h1", { className: "text-3xl font-bold text-gray-900" }, employeeData.name),
                    react_1.default.createElement("p", { className: "text-lg text-gray-600" }, employeeData.role),
                    react_1.default.createElement("div", { className: "flex items-center space-x-4 mt-2 text-sm text-gray-500" },
                        react_1.default.createElement("span", null, employeeData.team),
                        react_1.default.createElement("span", null, "\u2022"),
                        react_1.default.createElement("span", null,
                            "Level ",
                            employeeData.level),
                        react_1.default.createElement("span", null, "\u2022"),
                        react_1.default.createElement("span", null,
                            "Joined ",
                            new Date(employeeData.joinDate).toLocaleDateString()))),
                react_1.default.createElement("div", { className: "text-right" },
                    react_1.default.createElement("div", { className: "text-4xl font-bold text-gray-900" }, employeeData.currentGroScore),
                    react_1.default.createElement("div", { className: "flex items-center space-x-2" },
                        react_1.default.createElement("span", { className: `text-sm ${getTrendColor(employeeData.trend)}` },
                            employeeData.currentGroScore > employeeData.previousGroScore ? '+' : '',
                            employeeData.currentGroScore - employeeData.previousGroScore),
                        getTrendIcon(employeeData.trend)),
                    react_1.default.createElement("div", { className: "text-sm text-gray-500" }, "GRO Score")))),
        react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-4 mb-6" },
            react_1.default.createElement("nav", { className: "flex space-x-8" }, [
                { id: 'overview', name: 'Overview', icon: outline_1.ChartBarIcon },
                { id: 'communication', name: 'Communication', icon: outline_1.ChatBubbleLeftRightIcon },
                { id: 'process', name: 'Process', icon: outline_1.CogIcon },
                { id: 'complexity', name: 'Complexity', icon: outline_2.ArrowTrendingUpIcon },
                { id: 'activity', name: 'Activity', icon: outline_1.CalendarIcon }
            ].map((tab) => (react_1.default.createElement("button", { key: tab.id, onClick: () => setActiveTab(tab.id), className: `flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'}` },
                react_1.default.createElement(tab.icon, { className: "h-5 w-5" }),
                react_1.default.createElement("span", null, tab.name)))))),
        react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
            activeTab === 'overview' && (react_1.default.createElement("div", { className: "space-y-6" },
                react_1.default.createElement("h2", { className: "text-2xl font-bold text-gray-900" }, "GRO Score Breakdown"),
                react_1.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6" },
                    react_1.default.createElement("div", { className: "border rounded-lg p-6" },
                        react_1.default.createElement("div", { className: "flex items-center justify-between mb-4" },
                            react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900" }, "Communication"),
                            react_1.default.createElement("span", { className: "text-sm text-gray-500" }, "30% weight")),
                        react_1.default.createElement("div", { className: "text-3xl font-bold text-blue-600" }, employeeData.communication.score),
                        react_1.default.createElement("div", { className: "mt-2 text-sm text-gray-600" },
                            "Signal-to-Noise: ",
                            employeeData.communication.metrics.signalToNoise)),
                    react_1.default.createElement("div", { className: "border rounded-lg p-6" },
                        react_1.default.createElement("div", { className: "flex items-center justify-between mb-4" },
                            react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900" }, "Process"),
                            react_1.default.createElement("span", { className: "text-sm text-gray-500" }, "40% weight")),
                        react_1.default.createElement("div", { className: "text-3xl font-bold text-green-600" }, employeeData.process.score),
                        react_1.default.createElement("div", { className: "mt-2 text-sm text-gray-600" },
                            "PR Quality: ",
                            employeeData.process.metrics.prQuality)),
                    react_1.default.createElement("div", { className: "border rounded-lg p-6" },
                        react_1.default.createElement("div", { className: "flex items-center justify-between mb-4" },
                            react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900" }, "Complexity"),
                            react_1.default.createElement("span", { className: "text-sm text-gray-500" }, "30% weight")),
                        react_1.default.createElement("div", { className: "text-3xl font-bold text-purple-600" }, employeeData.complexity.score),
                        react_1.default.createElement("div", { className: "mt-2 text-sm text-gray-600" },
                            "Story Points: ",
                            employeeData.complexity.metrics.storyPoints))),
                react_1.default.createElement("div", { className: "border-t pt-6" },
                    react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-4 flex items-center" },
                        react_1.default.createElement(outline_1.LightBulbIcon, { className: "h-5 w-5 text-yellow-500 mr-2" }),
                        "Growth Recommendations"),
                    react_1.default.createElement("div", { className: "space-y-3" }, employeeData.recommendations.map((rec, index) => (react_1.default.createElement("div", { key: index, className: "flex items-start space-x-3 p-3 bg-blue-50 rounded-lg" },
                        react_1.default.createElement(outline_1.StarIcon, { className: "h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" }),
                        react_1.default.createElement("p", { className: "text-sm text-gray-700" }, rec)))))))),
            activeTab === 'communication' && (react_1.default.createElement("div", { className: "space-y-6" },
                react_1.default.createElement("h2", { className: "text-2xl font-bold text-gray-900" }, "Communication Metrics"),
                react_1.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
                    react_1.default.createElement("div", { className: "space-y-4" },
                        react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900" }, "Key Metrics"),
                        react_1.default.createElement("div", { className: "space-y-3" },
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Signal-to-Noise Ratio"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-blue-600" }, employeeData.communication.metrics.signalToNoise)),
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Message Clarity"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-blue-600" }, employeeData.communication.metrics.messageClarity)),
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Meeting Efficiency"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-blue-600" }, employeeData.communication.metrics.meetingEfficiency)),
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Response Time"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-blue-600" }, employeeData.communication.metrics.responseTime)))),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-4" }, "Insights"),
                        react_1.default.createElement("div", { className: "space-y-3" }, employeeData.communication.insights.map((insight, index) => (react_1.default.createElement("div", { key: index, className: "p-3 bg-green-50 border-l-4 border-green-400 rounded-r-lg" },
                            react_1.default.createElement("p", { className: "text-sm text-green-800" }, insight))))))))),
            activeTab === 'process' && (react_1.default.createElement("div", { className: "space-y-6" },
                react_1.default.createElement("h2", { className: "text-2xl font-bold text-gray-900" }, "Process Metrics"),
                react_1.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
                    react_1.default.createElement("div", { className: "space-y-4" },
                        react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900" }, "Development Process"),
                        react_1.default.createElement("div", { className: "space-y-3" },
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "PR Quality Score"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-green-600" }, employeeData.process.metrics.prQuality)),
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Review Cycle Time"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-green-600" }, employeeData.process.metrics.reviewCycleTime)),
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "CI/CD Success Rate"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-green-600" }, employeeData.process.metrics.ciCdSuccess)),
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Deployment Frequency"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-green-600" }, employeeData.process.metrics.deploymentFrequency)))),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-4" }, "Process Insights"),
                        react_1.default.createElement("div", { className: "space-y-3" }, employeeData.process.insights.map((insight, index) => (react_1.default.createElement("div", { key: index, className: "p-3 bg-green-50 border-l-4 border-green-400 rounded-r-lg" },
                            react_1.default.createElement("p", { className: "text-sm text-green-800" }, insight))))))))),
            activeTab === 'complexity' && (react_1.default.createElement("div", { className: "space-y-6" },
                react_1.default.createElement("h2", { className: "text-2xl font-bold text-gray-900" }, "Task Complexity & Impact"),
                react_1.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
                    react_1.default.createElement("div", { className: "space-y-4" },
                        react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900" }, "Complexity Metrics"),
                        react_1.default.createElement("div", { className: "space-y-3" },
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Average Story Points"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-purple-600" }, employeeData.complexity.metrics.storyPoints)),
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Initiative Work"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-purple-600" },
                                    employeeData.complexity.metrics.initiativeWork * 100,
                                    "%")),
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Reactive Work"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-purple-600" },
                                    employeeData.complexity.metrics.reactiveWork * 100,
                                    "%")),
                            react_1.default.createElement("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded-lg" },
                                react_1.default.createElement("span", { className: "text-sm font-medium text-gray-700" }, "Business Impact"),
                                react_1.default.createElement("span", { className: "text-lg font-bold text-purple-600" }, employeeData.complexity.metrics.businessImpact)))),
                    react_1.default.createElement("div", null,
                        react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-4" }, "Complexity Insights"),
                        react_1.default.createElement("div", { className: "space-y-3" }, employeeData.complexity.insights.map((insight, index) => (react_1.default.createElement("div", { key: index, className: "p-3 bg-purple-50 border-l-4 border-purple-400 rounded-r-lg" },
                            react_1.default.createElement("p", { className: "text-sm text-purple-800" }, insight))))))))),
            activeTab === 'activity' && (react_1.default.createElement("div", { className: "space-y-6" },
                react_1.default.createElement("h2", { className: "text-2xl font-bold text-gray-900" }, "Recent Activity"),
                react_1.default.createElement("div", { className: "space-y-4" }, employeeData.recentActivity.map((activity, index) => (react_1.default.createElement("div", { key: index, className: "flex items-center space-x-4 p-4 border rounded-lg" },
                    react_1.default.createElement("div", { className: `w-3 h-3 rounded-full ${activity.impact === 'High' ? 'bg-red-500' :
                            activity.impact === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}` }),
                    react_1.default.createElement("div", { className: "flex-1" },
                        react_1.default.createElement("p", { className: "font-medium text-gray-900" }, activity.action),
                        react_1.default.createElement("p", { className: "text-sm text-gray-500" }, activity.date)),
                    react_1.default.createElement("div", { className: "text-right" },
                        react_1.default.createElement("span", { className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${activity.type === 'feature' ? 'bg-blue-100 text-blue-800' :
                                activity.type === 'mentorship' ? 'bg-green-100 text-green-800' :
                                    activity.type === 'process' ? 'bg-purple-100 text-purple-800' :
                                        'bg-red-100 text-red-800'}` }, activity.type),
                        react_1.default.createElement("div", { className: "text-sm text-gray-500 mt-1" },
                            activity.impact,
                            " Impact")))))))))));
};
exports.default = EmployeeProfile;
