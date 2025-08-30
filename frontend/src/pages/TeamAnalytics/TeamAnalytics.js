"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const TeamAnalytics = () => {
    return (react_1.default.createElement("div", { className: "space-y-6" },
        react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
            react_1.default.createElement("h1", { className: "text-2xl font-bold text-gray-900" }, "Team Analytics"),
            react_1.default.createElement("p", { className: "text-gray-600 mt-1" }, "Compare team performance and identify bottlenecks")),
        react_1.default.createElement("div", { className: "bg-white rounded-lg shadow-sm p-6" },
            react_1.default.createElement("p", { className: "text-gray-500" }, "Team analytics content will be implemented here"))));
};
exports.default = TeamAnalytics;
