import profile_icon from "../assets/profile_icon.png";
import { assets } from "../assets/assets";

const MyProfile = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 text-sm text-gray-800">
      {/* User Info */}
      <div className="bg-white shadow p-4 rounded-md flex items-center gap-4">
        <img
          src={profile_icon}
          alt="Profile"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h2 className="font-bold text-lg">Mr. Hark Dhami</h2>
          <p>Email: harkdhami08@gmail.com</p>
          <p>Phone: 9862460586</p>
        </div>
      </div>

      {/* Address */}
      <div className="mt-6 bg-white shadow p-4 rounded-md">
        <h3 className="font-semibold mb-2">Saved Addresses</h3>
        <div className="border rounded p-2 w-full md:w-2/3">
          Nepal, Mahendranagar city, Building, House 77
        </div>
        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded text-sm">
          + Add New Address
        </button>
      </div>

      {/* Orders */}
      <div className="mt-8">
        <h3 className="text-lg font-bold mb-4">Your Orders</h3>

        {/* Order Card */}
        <div className="bg-white p-4 rounded-md shadow border">
          {/* Header */}
          <div className="flex justify-between items-center mb-3 text-sm font-medium">
            <span>
              Order ID:{" "}
              <span className="text-blue-600 hover:underline cursor-pointer">
                ORD1234
              </span>{" "}
              | Date: June 15, 2025
            </span>
            <div className="flex gap-2">
              <button className="border px-2 py-1 text-red-500 text-xs rounded hover:bg-red-50">
                CANCEL ORDER
              </button>
              <button className="border px-2 py-1 text-blue-500 text-xs rounded hover:bg-blue-50">
                TRACK ORDER
              </button>
            </div>
          </div>

          {/* Info Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
            <div>
              <h4 className="font-semibold mb-1">Contact</h4>
              <p>Harish Dhami</p>
              <p>Phone: 9862460586</p>
              <p>Email: harish@gmail.com</p>
            </div>

            <div>
              <h4 className="font-semibold mb-1">Shipping Address</h4>
              <p>Kanchanpur, Nepal - Ward 18, Bhimdatta</p>
            </div>

            <div>
              <h4 className="font-semibold mb-1">Payment</h4>
              <p>Cash on Delivery</p>
              <p>Shipping Fee: NPR 0</p>
              <p>Total: NPR 120000</p>
            </div>
          </div>

          {/* Items */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <img src={assets.macbook_image} alt="Item" className="w-12 h-12" />
              <div>
                <p>Mackbook</p>
                <p className="text-gray-500">1 × NPR 120000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
