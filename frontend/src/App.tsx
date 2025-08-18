// src/App.tsx - Version Context API
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProductsProvider } from './context/ProductsContext';
import LoginPage from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <AuthProvider>
      <ProductsProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </Router>
      </ProductsProvider>
    </AuthProvider>
  );
}

export default App;


// src/App-Redux.tsx - Version Redux Toolkit
// import React from 'react';
// import { Provider } from 'react-redux';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { store } from './store';
// import LoginPageRedux from './pages/Login-Redux';
// import DashboardRedux from './pages/Dashboard-Redux';

// function AppRedux() {
//   return (
//     <Provider store={store}>
//       <Router>
//         <Routes>
//           <Route path="/" element={<Navigate to="/dashboard" replace />} />
//           <Route path="/login" element={<LoginPageRedux />} />
//           <Route path="/dashboard" element={<DashboardRedux />} />
//         </Routes>
//       </Router>
//     </Provider>
//   );
// }

// export default AppRedux;