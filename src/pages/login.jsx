import Register from "./register";




 function LoginPage() {
  return (
    <div className="w-full h-200 bg-blue-100 flex items-center justify-center">
      
      <div className="text-center">
        {/* Logo */}
        <img
          src="p_mom-removebg-preview.png"
          alt="Pearl MOM"
          className="w-40 h-40 mx-auto"
        />

        <h1 className="text-2xl font-bold">Pearl MOM</h1>
        <p className="mb-4">Digital Pregnancy Care System</p>

        {/* Card */}
        <div className="w-[450px] bg-white shadow-lg rounded-lg p-5">
          
          <h2 className="text-xl font-semibold">Welcome Back</h2>
          <p className="mb-3">I am a</p>

          {/* Role Buttons */}
          <div className="flex gap-3 justify-center mb-4">
            <button className="w-20 h-8 bg-purple-300 rounded-lg hover:bg-pink-400">
              Mother
            </button>

            <button className="w-20 h-8 bg-purple-300 rounded-lg hover:bg-pink-400">
              Doctor
            </button>

            <button className="w-20 h-8 bg-purple-300 rounded-lg hover:bg-pink-400">
              Admin
            </button>
          </div>

          {/* Email */}
          <div className="text-left mb-3">
            <label className="block mb-1">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full h-10 border border-gray-300 rounded px-2"
            />
          </div>

          {/* Password */}
          <div className="text-left mb-4">
            <label className="block mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full h-10 border border-gray-300 rounded px-2"
            />
          </div>

          <div className="text-right mb-4 "> <button className="font-bold text-purple-300 hover:text-purple-500">Forgot Password?</button></div>

          {/* Button */}
          <button className="w-full h-10 bg-blue-500 text-white rounded hover:bg-blue-600 ">
            Sign In
          </button>
          <br></br>
          <p className="font-normal  ">Don't have an account? <button className=" font-bold text-purple-300 hover:text-purple-500 ">Register Now</button></p>
          
        
        </div>
      </div>
    </div>
  );
}

export default LoginPage;