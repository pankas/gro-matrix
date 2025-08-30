"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const Sidebar_1 = __importDefault(require("./Sidebar"));
const Header_1 = __importDefault(require("./Header"));
const Layout = ({ children }) => {
    return (react_1.default.createElement("div", { className: "flex h-screen bg-gray-50" },
        react_1.default.createElement(Sidebar_1.default, null),
        react_1.default.createElement("div", { className: "flex-1 flex flex-col overflow-hidden" },
            react_1.default.createElement(Header_1.default, null),
            react_1.default.createElement("main", { className: "flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6" }, children))));
};
exports.default = Layout;
