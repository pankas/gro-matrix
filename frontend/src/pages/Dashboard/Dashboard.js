"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const react_router_dom_1 = require("react-router-dom");
const outline_1 = require("@heroicons/react/24/outline");
const outline_2 = require("@heroicons/react/24/outline");
const Dashboard = () => {
    // Mock data - in real app this would come from API
    const mockData = {
        totalEmployees: 24,
        activeTeams: 4,
        avgGroScore: 78.5,
        topPerformers: [
            { name: 'Sarah Chen', score: 92, role: 'Senior Engineer', trend: 'up' },
            { name: 'Mike Johnson', score: 89, role: 'Tech Lead', trend: 'up' },
            { name: 'Alex Rodriguez', score: 87, role: 'Product Manager', trend: 'stable' },
        ],
        recentActivity: [
            { employee: 'Sarah Chen', action: 'Completed high-complexity feature', time: '2 hours ago' },
            { employee: 'Mike Johnson', action: 'Mentored junior developer', time: '4 hours ago' },
            { employee: 'Alex Rodriguez', action: 'Improved team communication process', time: '6 hours ago' },
        ]
    };
    const getTrendIcon = (trend) => {
        switch (trend) {
            case 'up':
                return react_1.default.createElement(outline_1.ArrowUpIcon, { className: "h-4 w-4 text-success-500" });
            case 'down':
                return react_1.default.createElement(outline_1.ArrowDownIcon, { className: "h-4 w-4 text-danger-500" });
            default:
                return react_1.default.createElement(outline_1.MinusIcon, { className: "h-4 w-4 text-gray-400" });
        }
    };
    const getTrendColor = (trend) => {
        switch (trend) {
            case 'up':
                return 'text-success-600';
            case 'down':
                return 'text-danger-600';
            default:
                return 'text-gray-600';
        }
    };
    return (react_1.default.createElement("div", { className: "space-y-6" },
        react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
            react_1.default.createElement("div", { className: "flex items-center justify-between" },
                react_1.default.createElement("div", null,
                    react_1.default.createElement("h1", { className: "text-2xl font-bold text-gray-900" }, "GRO Matrix Overview"),
                    react_1.default.createElement("p", { className: "text-gray-600 mt-1" }, "Track growth, development, and performance across your organization")),
                react_1.default.createElement("div", { className: "flex space-x-3" },
                    react_1.default.createElement("button", { className: "bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors" }, "Generate Report"),
                    react_1.default.createElement("button", { className: "border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors" }, "Export Data")))),
        react_1.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" },
            react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
                react_1.default.createElement("div", { className: "flex items-center" },
                    react_1.default.createElement("div", { className: "p-2 bg-primary-100 rounded-lg" },
                        react_1.default.createElement(outline_1.UserGroupIcon, { className: "h-6 w-6 text-primary-600" })),
                    react_1.default.createElement("div", { className: "ml-4" },
                        react_1.default.createElement("p", { className: "text-sm font-medium text-gray-600" }, "Total Employees"),
                        react_1.default.createElement("p", { className: "text-2xl font-bold text-gray-900" }, mockData.totalEmployees)))),
            react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
                react_1.default.createElement("div", { className: "flex items-center" },
                    react_1.default.createElement("div", { className: "p-2 bg-success-100 rounded-lg" },
                        react_1.default.createElement(outline_1.ChartBarIcon, { className: "h-6 w-6 text-success-600" })),
                    react_1.default.createElement("div", { className: "ml-4" },
                        react_1.default.createElement("p", { className: "text-sm font-medium text-gray-600" }, "Active Teams"),
                        react_1.default.createElement("p", { className: "text-2xl font-bold text-gray-900" }, mockData.activeTeams)))),
            react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
                react_1.default.createElement("div", { className: "flex items-center" },
                    react_1.default.createElement("div", { className: "p-2 bg-warning-100 rounded-lg" },
                        react_1.default.createElement(outline_2.ArrowTrendingUpIcon, { className: "h-6 w-6 text-warning-600" })),
                    react_1.default.createElement("div", { className: "ml-4" },
                        react_1.default.createElement("p", { className: "text-sm font-medium text-gray-600" }, "Avg GRO Score"),
                        react_1.default.createElement("p", { className: "text-2xl font-bold text-gray-900" }, mockData.avgGroScore)))),
            react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
                react_1.default.createElement("div", { className: "flex items-center" },
                    react_1.default.createElement("div", { className: "p-2 bg-purple-100 rounded-lg" },
                        react_1.default.createElement(outline_2.ArrowTrendingUpIcon, { className: "h-6 w-6 text-purple-600" })),
                    react_1.default.createElement("div", { className: "ml-4" },
                        react_1.default.createElement("p", { className: "text-sm font-medium text-gray-600" }, "Growth Rate"),
                        react_1.default.createElement("p", { className: "text-2xl font-bold text-gray-900" }, "+12%"))))),
        react_1.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6" },
            react_1.default.createElement("div", { className: "lg:col-span-2 bg-white rounded-lg shadow-sm p-6" },
                react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-4" }, "Top Performers"),
                react_1.default.createElement("div", { className: "space-y-4" }, mockData.topPerformers.map((performer, index) => (react_1.default.createElement("div", { key: index, className: "flex items-center justify-between p-4 bg-gray-50 rounded-lg" },
                    react_1.default.createElement("div", { className: "flex items-center space-x-3" },
                        react_1.default.createElement("div", { className: "w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center" },
                            react_1.default.createElement("span", { className: "text-primary-600 font-semibold text-sm" }, performer.name.charAt(0))),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("p", { className: "font-medium text-gray-900" }, performer.name),
                            react_1.default.createElement("p", { className: "text-sm text-gray-500" }, performer.role))),
                    react_1.default.createElement("div", { className: "flex items-center space-x-2" },
                        react_1.default.createElement("span", { className: "text-lg font-bold text-gray-900" }, performer.score),
                        getTrendIcon(performer.trend)))))),
                react_1.default.createElement("div", { className: "mt-4" },
                    react_1.default.createElement(react_router_dom_1.Link, { to: "/team/1", className: "text-primary-600 hover:text-primary-700 text-sm font-medium" }, "View all team members \u2192"))),
            react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
                react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-4" }, "Recent Activity"),
                react_1.default.createElement("div", { className: "space-y-3" }, mockData.recentActivity.map((activity, index) => (react_1.default.createElement("div", { key: index, className: "p-3 bg-gray-50 rounded-lg" },
                    react_1.default.createElement("p", { className: "text-sm font-medium text-gray-900" }, activity.employee),
                    react_1.default.createElement("p", { className: "text-xs text-gray-600 mt-1" }, activity.action),
                    react_1.default.createElement("p", { className: "text-xs text-gray-400 mt-1" }, activity.time))))))),
        react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
            react_1.default.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-4" }, "Quick Actions"),
            react_1.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4" },
                react_1.default.createElement(react_router_dom_1.Link, { to: "/employee/1", className: "p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors" },
                    react_1.default.createElement("div", { className: "flex items-center space-x-3" },
                        react_1.default.createElement(outline_1.UserGroupIcon, { className: "h-6 w-6 text-primary-600" }),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("p", { className: "font-medium text-gray-900" }, "View Employee Profile"),
                            react_1.default.createElement("p", { className: "text-sm text-gray-500" }, "Check individual GRO scores")))),
                react_1.default.createElement(react_router_dom_1.Link, { to: "/team/1", className: "p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors" },
                    react_1.default.createElement("div", { className: "flex items-center space-x-3" },
                        react_1.default.createElement(outline_1.ChartBarIcon, { className: "h-6 w-6 text-primary-600" }),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("p", { className: "font-medium text-gray-900" }, "Team Analytics"),
                            react_1.default.createElement("p", { className: "text-sm text-gray-500" }, "Compare team performance")))),
                react_1.default.createElement("button", { className: "p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors text-left" },
                    react_1.default.createElement("div", { className: "flex items-center space-x-3" },
                        react_1.default.createElement(outline_2.ArrowTrendingUpIcon, { className: "h-6 w-6 text-primary-600" }),
                        react_1.default.createElement("div", null,
                            react_1.default.createElement("p", { className: "font-medium text-gray-900" }, "Schedule Review"),
                            react_1.default.createElement("p", { className: "text-sm text-gray-500" }, "Plan 1:1 meetings"))))))));
};
exports.default = Dashboard;
