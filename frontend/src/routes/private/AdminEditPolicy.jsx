import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePolicyDetails, useUpdatePolicy } from '../../hooks/useAddPolicy';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const EditPolicy = () => {
  const { id } = useParams();
  
  const navigate = useNavigate();

  const { data: policy, isLoading } = usePolicyDetails(id);
  const { mutate: updatePolicy, isPending } = useUpdatePolicy();

  const [formData, setFormData] = useState({
    // policyNumber: '',
    type: 'auto',
    coverageDetails: '',
    premium: '',
    deductible: '',
    coverageAmount: '',
    // user: [''],
    isActive: true,
  });

  useEffect(() => {
    if (policy) {
      setFormData({
        policyNumber: policy.policyNumber || '',
        type: policy.type || 'auto',
        coverageDetails: policy.coverageDetails || '',
        premium: policy.premium || '',
        deductible: policy.deductible || '',
        coverageAmount: policy.coverageAmount || '',
        user: Array.isArray(policy.user)
          ? policy.user.map((u) => (typeof u === 'object' ? u._id : u))
          : [policy.user],
        isActive: policy.isActive ?? true,
      });
    }
  }, [policy]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      premium: parseFloat(formData.premium),
      deductible: parseFloat(formData.deductible),
      coverageAmount: parseFloat(formData.coverageAmount),
      user: formData.user,
    };

    updatePolicy({data:payload,id}, {
      onSuccess: () => {
        toast.success('✅ Policy updated successfully!');
        setTimeout(() => navigate('/admin/policies'), 1200);
      },
      onError: (err) => {
        toast.error(`❌ ${err.message}`);
      },
    });
  };

  if (isLoading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <ToastContainer position="top-right" />
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">✏️ Edit Policy</h2>
        <form onSubmit={handleSubmit} className="grid gap-6">
          {/* Policy Number */}
          {/* <div className="relative">
            <input
              name="policyNumber"
              type="text"
              value={formData.policyNumber}
              onChange={handleChange}
              required
              className="peer w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg bg-transparent focus:outline-none focus:border-blue-500"
              placeholder=" "
            />
            <label className="absolute left-3 top-2 text-sm text-gray-500 peer-placeholder-shown:top-3 transition-all">
              Policy Number
            </label>
          </div> */}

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

          {/* Premium, Deductible, Coverage Amount */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['premium', 'deductible', 'coverageAmount'].map((field) => (
              <div className="relative" key={field}>
                <input
                  name={field}
                  type="number"
                  value={formData[field]}
                  onChange={handleChange}
                  required
                  className="peer w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder=" "
                />
                <label className="absolute left-3 top-2 text-sm text-gray-500 peer-placeholder-shown:top-3 transition-all capitalize">
                  {field}
                </label>
              </div>
            ))}
          </div>

          {/* User IDs */}
          {/* <div className="relative">
            <input
              name="user"
              type="text"
              value={formData.user.join(',')}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  user: e.target.value.split(',').map((id) => id.trim()),
                })
              }
              required
              className="peer w-full px-3 pt-5 pb-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder=" "
            />
            <label className="absolute left-3 top-2 text-sm text-gray-500 peer-placeholder-shown:top-3 transition-all">
              User ID(s) (comma-separated)
            </label>
          </div> */}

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

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isPending}
            className="w-full md:w-auto mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition duration-200"
          >
            {isPending ? 'Updating...' : 'Update Policy'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditPolicy;
