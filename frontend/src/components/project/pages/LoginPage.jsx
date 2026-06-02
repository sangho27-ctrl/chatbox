import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, registerSchema } from '../../../schemas/auth.schema';
import { useAuth } from '../../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const { login, register: registerUser, isLoggingIn, isRegistering } = useAuth();
  const navigate = useNavigate();

  const loginForm = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', password_confirmation: '' },
  });

  const onLoginSubmit = async (data) => {
    try {
      const response = await login(data);
      if (response.success) {
        navigate('/');
      }
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const onRegisterSubmit = async (data) => {
    try {
      const response = await registerUser(data);
      if (response.success) {
        alert('Registration successful! Please login.');
        registerForm.reset();
      }
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <section id="form">
      <div className="container">
        <div className="row">
          <div className="col-sm-4 col-sm-offset-1">
            <div className="login-form">
              <h2>Login to your account</h2>
              <form onSubmit={loginForm.handleSubmit(onLoginSubmit)}>
                <input {...loginForm.register('email')} type="email" placeholder="Email Address" />
                {loginForm.formState.errors.email && <span className="text-danger">{loginForm.formState.errors.email.message}</span>}
                
                <input {...loginForm.register('password')} type="password" placeholder="Password" />
                {loginForm.formState.errors.password && <span className="text-danger">{loginForm.formState.errors.password.message}</span>}
                
                <button type="submit" className="btn btn-default" disabled={isLoggingIn}>
                  {isLoggingIn ? 'Logging in...' : 'Login'}
                </button>
              </form>
            </div>
          </div>
          <div className="col-sm-1">
            <h2 className="or">OR</h2>
          </div>
          <div className="col-sm-4">
            <div className="signup-form">
              <h2>New User Signup!</h2>
              <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)}>
                <input {...registerForm.register('name')} type="text" placeholder="Name" />
                {registerForm.formState.errors.name && <span className="text-danger">{registerForm.formState.errors.name.message}</span>}
                
                <input {...registerForm.register('email')} type="email" placeholder="Email Address" />
                {registerForm.formState.errors.email && <span className="text-danger">{registerForm.formState.errors.email.message}</span>}
                
                <input {...registerForm.register('password')} type="password" placeholder="Password" />
                {registerForm.formState.errors.password && <span className="text-danger">{registerForm.formState.errors.password.message}</span>}
                
                <input {...registerForm.register('password_confirmation')} type="password" placeholder="Confirm Password" />
                {registerForm.formState.errors.password_confirmation && <span className="text-danger">{registerForm.formState.errors.password_confirmation.message}</span>}
                
                <button type="submit" className="btn btn-default" disabled={isRegistering}>
                  {isRegistering ? 'Signing up...' : 'Signup'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LoginPage;
