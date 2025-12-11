import React from "react";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="bg-white shadow rounded-lg p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to User Management System
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          This is a learning project for .NET Entity Framework with a React
          frontend.
        </p>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-2">
            Project Structure
          </h2>
          <ul className="list-disc list-inside text-blue-800 space-y-1">
            <li>
              <strong>/components</strong> - React components (UI)
            </li>
            <li>
              <strong>/context</strong> - Global state with React Context
            </li>
            <li>
              <strong>/services/web-api</strong> - API interfaces (abstraction)
            </li>
            <li>
              <strong>/services/rest</strong> - REST API implementation
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Features</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>User registration form</li>
            <li>View all registered users</li>
            <li>Delete users</li>
            <li>Scalable architecture with separation of concerns</li>
          </ul>
        </div>
        <div className="mt-8">
          <Link
            to="/users"
            className="inline-block bg-blue-600 text-white font-bold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors"
          >
            Go to User Registration →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
