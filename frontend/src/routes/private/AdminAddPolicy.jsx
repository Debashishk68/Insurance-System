import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAddPolicy } from '../../hooks/useAddPolicy';
import { toast, ToastContainer } from 'react-toastify';
import AdminSidebar from '../../components/AdminSidebar';

const AddPolicy = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    policyNumber: '',
    type: 'auto',
    coverageDetails: '',
    premium: '',
    deductible: '',
    coverageAmount: '',
    isActive: true
  });

  const {
    mutate: addPolicy,
    isSuccess,
    isPending,
    isError,
    error
  } = useAddPolicy();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      premium: parseFloat(formData.premium),
      deductible: parseFloat(formData.deductible),
      coverageAmount: parseFloat(formData.coverageAmount),
    };

    addPolicy(payload, {
      onSuccess: () => {
        navigate('/admin/policies');
      },
      onError: (error) => {
        toast.error(`Error: ${error.message}`);
      }
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* 👉 Fixed Sidebar */}
      <div className="w-64 h-screen fixed left-0 top-0 z-10 border-r bg-white shadow-lg">
        <AdminSidebar />
      </div>

      {/* 👉 Main Content */}
      <div className="flex-1 ml-64 p-10">
        <ToastContainer position="top-right" />
        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">📝 Add New Policy</h2>
          <form onSubmit={handleSubmit} className="grid gap-6">
            {/* ... (form fields remain unchanged) ... */}

            {/* Type */}
            <div className="relative">
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="auto">Auto</option>
                <option value="home">Home</option>
                <option value="life">Life</option>
                <option value="health">Health</option>
              </select>
              <label className="block text-sm text-gray-500 mt-1">Policy Type</label>
            </div>

            {/* Coverage Details */}
            <div className="relative">
              <textarea
                name="coverageDetails"
                value={formData.coverageDetails}
                onChange={handleChange}
                required
                className="w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                rows="4"
                placeholder=" "
              />
              <label className="absolute left-3 top-2 text-sm text-gray-500 peer-placeholder-shown:top-3 transition-all">
                Coverage Details
              </label>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Premium */}
              <div className="relative">
                <input
                  name="premium"
                  type="number"
                  value={formData.premium}
                  onChange={handleChange}
                  required
                  className="peer w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder=" "
                />
                <label className="absolute left-3 top-2 text-sm text-gray-500 peer-placeholder-shown:top-3 transition-all">
                  Premium
                </label>
              </div>

              {/* Deductible */}
              <div className="relative">
                <input
                  name="deductible"
                  type="number"
                  value={formData.deductible}
                  onChange={handleChange}
                  required
                  className="peer w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder=" "
                />
                <label className="absolute left-3 top-2 text-sm text-gray-500 peer-placeholder-shown:top-3 transition-all">
                  Deductible
                </label>
              </div>

              {/* Coverage Amount */}
              <div className="relative">
                <input
                  name="coverageAmount"
                  type="number"
                  value={formData.coverageAmount}
                  onChange={handleChange}
                  required
                  className="peer w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder=" "
                />
                <label className="absolute left-3 top-2 text-sm text-gray-500 peer-placeholder-shown:top-3 transition-all">
                  Coverage Amount
                </label>
              </div>
            </div>

            {/* Is Active */}
            <div className="flex items-center gap-3 mt-2">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="h-5 w-5 text-blue-600"
              />
              <label className="text-gray-700">Mark as Active</label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isPending}
              className="w-full md:w-auto mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition duration-200"
            >
              {isPending ? 'Submitting...' : 'Add Policy'}
            </button>

            {/* Error / Success */}
            {isError && <p className="text-red-600 text-sm mt-2">❌ {error.message}</p>}
            {isSuccess && <p className="text-green-600 text-sm mt-2 animate-pulse">✅ Policy added successfully!</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPolicy;
