import React, { useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { Eye, EyeOff, Loader2, Lock } from 'lucide-react'
import toast from 'react-hot-toast'


const Signuppage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
  })
  
  const { signup, isSigningUp } = useAuthStore()

  const validateForm = (formData) => {
    const { fullname, email, password } = formData;

    if (!fullname || fullname.trim().length < 3) {
      toast.error("Full name is required and must be at least 3 characters.");
      return false;
    }

    if (!email || !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return false;
    }

    if (!password || password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return false;
    }

    // Add more fields if needed (like confirm password, etc.)

    return true;
  };



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const success = validateForm(formData)
    if (success===true) signup(formData)
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#1e1b26] text-white">
      {/* Left - Form */}
      <div className="flex flex-col justify-center items-center px-8 py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-center text-yellow-400">Chatty</h1>
            <h2 className="text-2xl font-semibold text-center">Create Account</h2>
            <p className="text-sm text-center text-gray-400">Get started with your free account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-gray-300">Full Name</label>
              <input
                type="text"
                name="fullname"
                placeholder="John Doe"
                value={formData.fullname}
                onChange={handleChange}
                className="w-full px-4 py-2 mt-1 bg-[#2a2733] border border-gray-600 rounded-md focus:outline-none focus:border-yellow-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-300">Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 mt-1 bg-[#2a2733] border border-gray-600 rounded-md focus:outline-none focus:border-yellow-500"
              />
            </div>

            <div className="relative">
              <div className='absolute inset-y-0 left-0 pl-3 mt-5 flex items-center pointer-events-none'>
                <Lock className='size-5 text-base-content/40' />
              </div>

              <label className="text-sm text-gray-300">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-10 pr-10 py-2 mt-1 bg-[#2a2733] border border-gray-600 rounded-md focus:outline-none focus:border-yellow-500"

              />
              <button
                type="button"
                className="absolute right-3 top-9 text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-2 mt-4 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-md transition duration-200"
              disabled={isSigningUp}
            >
              {isSigningUp ? (
                <>
                  <Loader2 className='size-5 animate-spin' />
                  Loading...
                </>
              ) : "Create Account"}
            </button>
          </form>

          <p className="text-sm text-center text-gray-400">
            Already have an account?{" "}
            <a href="/login" className="text-yellow-500 hover:underline">
              Sign in
            </a>
          </p>
        </div>
      </div>

      {/* Right - Visual/Info */}
      <div className="hidden lg:flex flex-col justify-center items-center bg-[#2a2733] text-center px-10">
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-16 h-16 bg-[#3a3644] rounded-md"></div>
          ))}
        </div>
        <h3 className="text-xl font-semibold text-yellow-400">Join our community</h3>
        <p className="text-gray-400 mt-2 max-w-xs">
          Connect with friends, share moments, and stay in touch with your loved ones.
        </p>
      </div>
    </div>
  )
}

export default Signuppage
