import Layout from '../../components/Layout';
import PlanTableRow from '../../components/PlanTableRow';

const InsuranceLandingPage = () => {
  const plans = [
    {
      title: 'Life Insurance',
      description: 'Secure your family’s future with flexible term, whole, or universal policies.',
    },
    {
      title: 'Health Insurance',
      description: 'Access quality healthcare including doctor visits, hospital stays, and preventive services.',
    },
    {
      title: 'Auto Insurance',
      description: 'Protect your vehicle with reliable coverage for accidents, theft, and liability.',
    },
    {
      title: 'Home Insurance',
      description: 'Safeguard your home and belongings from damage, theft, and natural disasters.',
    },
  ];

  const comparison = [
    {
      plan: 'Basic Plan',
      coverage: 'Essential coverage',
      premium: '$50/month',
      deductible: '$1000',
    },
    {
      plan: 'Standard Plan',
      coverage: 'Enhanced coverage',
      premium: '$75/month',
      deductible: '$500',
    },
    {
      plan: 'Premium Plan',
      coverage: 'Comprehensive coverage',
      premium: '$100/month',
      deductible: '$250',
    },
  ];

  return (
    <Layout>
      <section className="text-center mt-10 mb-12 px-4 sm:px-0">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
          Protect What Matters Most
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto text-lg">
          Choose from flexible insurance plans designed to meet your life’s needs—whether it's your health, home, vehicle, or future.
        </p>
      </section>

      {/* Insurance Overview Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-12 px-4 sm:px-0">
        {plans.map((plan, i) => (
          <div
            key={i}
            className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{plan.title}</h3>
            <p className="text-gray-600">{plan.description}</p>
          </div>
        ))}
      </section>

      {/* Comparison Table */}
      <section className="px-4 sm:px-0">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Compare Plans</h2>
        <div className="overflow-x-auto bg-white shadow-md rounded-xl">
          <table className="min-w-full table-auto">
            <thead className="bg-gray-100 text-left text-sm font-semibold text-gray-700">
              <tr>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Coverage</th>
                <th className="px-4 py-3">Premium</th>
                <th className="px-4 py-3">Deductible</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {comparison.map((row, i) => (
                <PlanTableRow key={i} {...row} />
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  );
};

export default InsuranceLandingPage;
