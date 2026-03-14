import React, { useState } from 'react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
      <div className="card-custom w-100" style={{ maxWidth: '450px' }}>
        <div className="d-flex justify-content-between mb-4 border-bottom pb-2">
          <button
            className={`btn flex-grow-1 fw-bold fs-5 ${isLogin ? 'text-success border-bottom border-success border-3' : 'text-secondary border-0'}`}
            onClick={() => setIsLogin(true)}
          >
            Log In
          </button>
          <button
            className={`btn flex-grow-1 fw-bold fs-5 ${!isLogin ? 'text-success border-bottom border-success border-3' : 'text-secondary border-0'}`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <form>
          {!isLogin && (
            <div className="mb-3">
              <label className="form-label form-label-custom">Full Name</label>
              <input type="text" className="form-control form-control-custom" placeholder="John Doe" />
            </div>
          )}
          <div className="mb-3">
            <label className="form-label form-label-custom">Email address</label>
            <input type="email" className="form-control form-control-custom" placeholder="name@example.com" />
          </div>
          <div className="mb-4">
            <label className="form-label form-label-custom">Password</label>
            <input type="password" className="form-control form-control-custom" placeholder="••••••••" />
          </div>

          <button type="button" className="btn btn-primary-custom w-100 mb-3">
            {isLogin ? 'Log In' : 'Create Account'}
          </button>

          {isLogin && (
            <div className="text-center">
              <a href="/" className="text-decoration-none text-success small">Forgot your password?</a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Auth;
