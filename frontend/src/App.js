"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const react_router_dom_1 = require("react-router-dom");
const Dashboard_1 = __importDefault(require("./pages/Dashboard/Dashboard"));
const EmployeeProfile_1 = __importDefault(require("./pages/EmployeeProfile/EmployeeProfile"));
function App() {
    return (react_1.default.createElement(react_router_dom_1.BrowserRouter, null,
        react_1.default.createElement("div", { style: {
                padding: '20px',
                fontFamily: 'Arial, sans-serif',
                backgroundColor: '#f9fafb',
                minHeight: '100vh'
            } },
            react_1.default.createElement("nav", { style: {
                    backgroundColor: 'white',
                    padding: '20px',
                    borderRadius: '12px',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                    marginBottom: '30px'
                } },
                react_1.default.createElement("div", { style: {
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        maxWidth: '1200px',
                        margin: '0 auto'
                    } },
                    react_1.default.createElement("h1", { style: {
                            color: '#2563eb',
                            fontSize: '2rem',
                            margin: 0
                        } }, "\uD83D\uDE80 GRO Matrix"),
                    react_1.default.createElement("div", { style: { display: 'flex', gap: '20px' } },
                        react_1.default.createElement(react_router_dom_1.Link, { to: "/", style: {
                                color: '#6b7280',
                                textDecoration: 'none',
                                padding: '10px 16px',
                                borderRadius: '8px',
                                transition: 'all 0.2s'
                            }, onMouseEnter: (e) => e.currentTarget.style.backgroundColor = '#f3f4f6', onMouseLeave: (e) => e.currentTarget.style.backgroundColor = 'transparent' }, "Dashboard"),
                        react_1.default.createElement(react_router_dom_1.Link, { to: "/employee/1", style: {
                                color: '#6b7280',
                                textDecoration: 'none',
                                padding: '10px 16px',
                                borderRadius: '8px',
                                transition: 'all 0.2s'
                            }, onMouseEnter: (e) => e.currentTarget.style.backgroundColor = '#f3f4f6', onMouseLeave: (e) => e.currentTarget.style.backgroundColor = 'transparent' }, "My Profile")))),
            react_1.default.createElement("div", { style: { maxWidth: '1200px', margin: '0 auto' } },
                react_1.default.createElement(react_router_dom_1.Routes, null,
                    react_1.default.createElement(react_router_dom_1.Route, { path: "/", element: react_1.default.createElement(Dashboard_1.default, null) }),
                    react_1.default.createElement(react_router_dom_1.Route, { path: "/employee/:id", element: react_1.default.createElement(EmployeeProfile_1.default, null) }))),
            react_1.default.createElement("div", { style: {
                    textAlign: 'center',
                    marginTop: '50px',
                    padding: '20px',
                    color: '#9ca3af',
                    fontSize: '0.9rem'
                } },
                react_1.default.createElement("p", { style: { margin: '5px 0' } },
                    "Backend API: ",
                    react_1.default.createElement("a", { href: "http://localhost:8000", style: { color: '#3b82f6', textDecoration: 'none' } }, "http://localhost:8000")),
                react_1.default.createElement("p", { style: { margin: '5px 0' } },
                    "API Documentation: ",
                    react_1.default.createElement("a", { href: "http://localhost:8000/docs", style: { color: '#3b82f6', textDecoration: 'none' } }, "http://localhost:8000/docs"))))));
}
exports.default = App;
