"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const react_router_dom_1 = require("react-router-dom");
const outline_1 = require("@heroicons/react/24/outline");
const outline_2 = require("@heroicons/react/24/outline");
const Sidebar = () => {
    const location = (0, react_router_dom_1.useLocation)();
    const navigation = [
        { name: 'Dashboard', href: '/', icon: outline_1.HomeIcon },
        { name: 'Employee Profile', href: '/employee/1', icon: outline_1.UserGroupIcon },
        { name: 'Team Analytics', href: '/team/1', icon: outline_1.ChartBarIcon },
        { name: 'Growth Trends', href: '/trends', icon: outline_2.ArrowTrendingUpIcon },
        { name: 'Settings', href: '/settings', icon: outline_1.CogIcon },
    ];
    return (react_1.default.createElement("div", { className: "hidden md:flex md:flex-shrink-0" },
        react_1.default.createElement("div", { className: "flex flex-col w-64" },
            react_1.default.createElement("div", { className: "flex flex-col h-0 flex-1 bg-white border-r border-gray-200" },
                react_1.default.createElement("div", { className: "flex-1 flex flex-col pt-5 pb-4 overflow-y-auto" },
                    react_1.default.createElement("div", { className: "flex items-center flex-shrink-0 px-4" },
                        react_1.default.createElement("div", { className: "flex items-center" },
                            react_1.default.createElement("div", { className: "w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center" },
                                react_1.default.createElement("span", { className: "text-white font-bold text-lg" }, "G")),
                            react_1.default.createElement("div", { className: "ml-3" },
                                react_1.default.createElement("h1", { className: "text-xl font-semibold text-gray-900" }, "GRO Matrix"),
                                react_1.default.createElement("p", { className: "text-sm text-gray-500" }, "Growth & Development")))),
                    react_1.default.createElement("nav", { className: "mt-8 flex-1 px-2 space-y-1" }, navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (react_1.default.createElement(react_router_dom_1.Link, { key: item.name, to: item.href, className: `group flex items-center px-2 py-2 text-sm font-medium rounded-md ${isActive
                                ? 'bg-primary-100 text-primary-900'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}` },
                            react_1.default.createElement(item.icon, { className: `mr-3 flex-shrink-0 h-6 w-6 ${isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'}`, "aria-hidden": "true" }),
                            item.name));
                    })))))));
};
exports.default = Sidebar;
