import { useState } from "react";



export default function App() {

  const RENDER_URL = "https://website-avskexim-admin-backend.onrender.com";
  const [formData, setFormData] = useState({
    productName: '',
    hsCode: '',
    description: '',
    rate: '',
    availability: 'Available' // Default radio value
  });

  const [existingProductId, setExistingProductId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNameBlur = async () => {
    if (!formData.productName) return;

    try {
      // Call your backend API to search for the product
      const response = await fetch(`${RENDER_URL}/api/products?name=${formData.productName}`);
      const product = await response.json();

      if (product && product.id) {
        // Product exists! Auto-fill the form
        setFormData({
          productName: product.productName,
          hsCode: product.hsCode,
          description: product.description,
          rate: product.rate,
          availability: product.availability
        });
        setExistingProductId(product.id); // Save ID for the update request
      } else {
        // Product doesn't exist, reset ID so we know to INSERT later
        setExistingProductId(null);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = existingProductId 
        ? `${RENDER_URL}/api/products/${existingProductId}` // UPDATE URL
        : `${RENDER_URL}/api/products`;                     // INSERT URL
        
    const method = existingProductId ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert(existingProductId ? 'Product Updated Successfully!' : 'Product Added Successfully!');
        // Optional: clear form here
      }
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  const options = ['Available', 'Unavailable'];
  return (
    <div className="isolate bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-1/2 -z-10 aspect-1155/678 w-144.5 max-w-none -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%-40rem)] sm:w-288.75"
        />
      </div>
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">Product Add</h2>
        <p className="mt-2 text-lg/8 text-gray-400">Add Product if it avaiable.</p>
      </div>
      <form onSubmit={handleSubmit} className="mx-auto mt-16 max-w-xl sm:mt-20">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          <div>
            <label htmlFor="first-name" className="block text-sm/6 font-semibold text-white">
              Product Name
            </label>
            <div className="mt-2.5">
              <input
                id="productName"
                name="productName"
                type="text"
                value={formData.productName} 
                onChange={handleChange} 
                onBlur={handleNameBlur}
                autoComplete="given-name"
                className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"
              />
            </div>
          </div>
          <div>
            <label htmlFor="last-name" className="block text-sm/6 font-semibold text-white">
              Product HS CODE
            </label>
            <div className="mt-2.5">
              <input
                id="hsCode"
                name="hsCode"
                type="text"
                value={formData.hsCode} 
                onChange={handleChange}
                autoComplete="family-name"
                className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="company" className="block text-sm/6 font-semibold text-white">
              Description
            </label>
            <div className="mt-2.5">
              <input
                id="description"
                name="description"
                type="text"
                value={formData.description} 
                onChange={handleChange}
                autoComplete="organization"
                className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="email" className="block text-sm/6 font-semibold text-white">
              Rate
            </label>
            <div className="mt-2.5">
              <input
                id="rate"
                name="rate"
                type="text"
                value={formData.rate} 
                onChange={handleChange}
                autoComplete="email"
                className="block w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"
              />
            </div>
          </div>
          <div className="">

            <h2 className="text-left text-white text-xl font-semibold mb-5 ">
              Availability
            </h2>
            <div className="flex items-center gap-8">
              {options.map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <div className="relative flex items-center justify-center">
                    <input
                      type="radio"
                      name="availability"
                      value={option}
                      checked={formData.availability === option}
                      onChange={handleChange}
                      className="peer appearance-none w-5 h-5 border-2 border-slate-700 rounded-full bg-transparent checked:bg-[#6366f1] checked:border-[#6366f1] cursor-pointer transition-all"
                    />
                    <div className="absolute w-2 h-2 bg-white rounded-full opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"></div>
                  </div>
                  <span className="text-white font-medium select-none">
                    {option}
                  </span>
                </label>
              ))}
            </div>
          </div>


        </div>
        <div className="mt-10">
          <button
            type="submit"
            className="block w-full rounded-md bg-indigo-500 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            Upload
          </button>
        </div>
      </form>
      <br />
      <br />
      <br />
      <br />
      <br />
    </div>
  )
}
