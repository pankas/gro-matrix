"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const outline_1 = require("@heroicons/react/24/outline");
const Header = () => {
    return (react_1.default.createElement("header", { className: "bg-white shadow-sm border-b border-gray-200" },
        react_1.default.createElement("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
            react_1.default.createElement("div", { className: "flex justify-between items-center h-16" },
                react_1.default.createElement("div", { className: "flex items-center" },
                    react_1.default.createElement("h2", { className: "text-xl font-semibold text-gray-900" }, "GRO Matrix Dashboard")),
                react_1.default.createElement("div", { className: "flex items-center space-x-4" },
                    react_1.default.createElement("button", { className: "p-2 text-gray-400 hover:text-gray-500" },
                        react_1.default.createElement(outline_1.BellIcon, { className: "h-6 w-6" })),
                    react_1.default.createElement("div", { className: "flex items-center space-x-3" },
                        react_1.default.createElement("div", { className: "text-sm" },
                            react_1.default.createElement("p", { className: "text-gray-900 font-medium" }, "John Doe"),
                            react_1.default.createElement("p", { className: "text-gray-500" }, "Engineering Manager")),
                        react_1.default.createElement("button", { className: "p-1 text-gray-400 hover:text-gray-500" },
                            react_1.default.createElement(outline_1.UserCircleIcon, { className: "h-8 w-8" }))))))));
};
exports.default = Header;
