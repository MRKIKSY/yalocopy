import { useState } from "react";
import API from "../api";

export default function RentFinanceForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    // Step 1: Eligibility & Referral
    age: "",
    employmentDuration: "",
    employmentStatus: "",
    employerReferred: "",

    // Step 2: Personal Details
    fullName: "",
    dateOfBirth: "",
    bvn: "",
    occupation: "",
    address: "",

    // Step 3: Employment Details
    businessName: "",
    rcNumber: "",
    businessAddress: "",
    businessDuration: "",
    monthlyIncome: "",

    // Step 4: Property Details
    propertyType: "",
    yearlyRent: "",
    moveInDate: "",
    landlordName: "",
    landlordPhone: "",
    repaymentPeriod: "",

    // Step 5: Documents (upload placeholders)
    tenancyDoc: null,
    validId: null,
    businessStatement: null,
    personalStatement: null,
  });

  const nextStep = () => setStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const submit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      await API.post("/finance", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Application submitted successfully!");
      setForm({}); // reset form
      setStep(1);
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-xl mt-8">
      <h2 className="text-2xl font-bold mb-4 text-center">Rent Finance Application</h2>
      <form onSubmit={submit} className="space-y-4">

        {/* Step 1: Eligibility */}
        {step === 1 && (
          <div className="space-y-2">
            <h3 className="font-semibold">Eligibility Criteria</h3>
            <p>• You must be at least 18 years old.</p>
            <p>• You must have worked at your current company for at least 6 months.</p>
            <p>• You must be employed or self-employed (students/unemployed ineligible).</p>

            <input
              type="number"
              placeholder="Your Age"
              value={form.age}
              onChange={e => setForm({ ...form, age: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />

            <input
              type="text"
              placeholder="Months at current company"
              value={form.employmentDuration}
              onChange={e => setForm({ ...form, employmentDuration: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />

            <select
              value={form.employmentStatus}
              onChange={e => setForm({ ...form, employmentStatus: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            >
              <option value="">Employment Status</option>
              <option>Employed</option>
              <option>Self Employed</option>
              <option>Student</option>
              <option>Unemployed</option>
            </select>

            <select
              value={form.employerReferred}
              onChange={e => setForm({ ...form, employerReferred: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            >
              <option value="">Were you referred by your employer?</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
        )}

        {/* Step 2: Personal Details */}
        {step === 2 && (
          <div className="space-y-2">
            <h3 className="font-semibold">Personal Details</h3>
            <input
              placeholder="Full Name"
              value={form.fullName}
              onChange={e => setForm({ ...form, fullName: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="date"
              placeholder="Date of Birth"
              value={form.dateOfBirth}
              onChange={e => setForm({ ...form, dateOfBirth: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="BVN"
              value={form.bvn}
              onChange={e => setForm({ ...form, bvn: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="Occupation"
              value={form.occupation}
              onChange={e => setForm({ ...form, occupation: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="Address"
              value={form.address}
              onChange={e => setForm({ ...form, address: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
          </div>
        )}

        {/* Step 3: Employment Details */}
        {step === 3 && (
          <div className="space-y-2">
            <h3 className="font-semibold">Employment Details</h3>
            <input
              placeholder="Business Name"
              value={form.businessName}
              onChange={e => setForm({ ...form, businessName: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="RC Number"
              value={form.rcNumber}
              onChange={e => setForm({ ...form, rcNumber: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="Business Address"
              value={form.businessAddress}
              onChange={e => setForm({ ...form, businessAddress: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="Business Duration (months)"
              value={form.businessDuration}
              onChange={e => setForm({ ...form, businessDuration: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="Monthly Income (NGN)"
              value={form.monthlyIncome}
              onChange={e => setForm({ ...form, monthlyIncome: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
          </div>
        )}

        {/* Step 4: Property Details */}
        {step === 4 && (
          <div className="space-y-2">
            <h3 className="font-semibold">Property Details</h3>
            <input
              placeholder="Type of Property"
              value={form.propertyType}
              onChange={e => setForm({ ...form, propertyType: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="Yearly Rent (NGN)"
              value={form.yearlyRent}
              onChange={e => setForm({ ...form, yearlyRent: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="date"
              placeholder="Move-in Date"
              value={form.moveInDate}
              onChange={e => setForm({ ...form, moveInDate: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="Landlord Name"
              value={form.landlordName}
              onChange={e => setForm({ ...form, landlordName: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <input
              placeholder="Landlord Phone (+234...)"
              value={form.landlordPhone}
              onChange={e => setForm({ ...form, landlordPhone: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            />
            <select
              value={form.repaymentPeriod}
              onChange={e => setForm({ ...form, repaymentPeriod: e.target.value })}
              className="w-full px-4 py-2 border rounded"
            >
              <option value="">Repayment Period</option>
              <option>6 Months</option>
              <option>9 Months</option>
              <option>12 Months</option>
            </select>
          </div>
        )}

        {/* Step 5: Documents */}
        {step === 5 && (
          <div className="space-y-2">
            <h3 className="font-semibold">Documents</h3>
            <input type="file" onChange={e => setForm({ ...form, tenancyDoc: e.target.files[0] })} />
            <input type="file" onChange={e => setForm({ ...form, validId: e.target.files[0] })} />
            <input type="file" onChange={e => setForm({ ...form, businessStatement: e.target.files[0] })} />
            <input type="file" onChange={e => setForm({ ...form, personalStatement: e.target.files[0] })} />
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-4">
          {step > 1 && (
            <button type="button" onClick={prevStep} className="px-4 py-2 bg-gray-300 rounded">
              Back
            </button>
          )}
          {step < 5 && (
            <button type="button" onClick={nextStep} className="px-4 py-2 bg-blue-600 text-white rounded">
              Next
            </button>
          )}
          {step === 5 && (
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
              Submit Application
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
