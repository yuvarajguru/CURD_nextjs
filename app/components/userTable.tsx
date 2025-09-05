import React, { useEffect, useMemo, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addUser, deleteUser, updateUser } from "../store/userSlice";

export default function userTable() {
  const stateCity = useMemo<any>(
    () => ({
      Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode"],
      Karnataka: ["Bengaluru", "Mysore", "Mangalore"],
      TamilNadu: ["Chennai", "Coimbatore", "Madurai"],
    }),
    []
  );

  //   const dispatch = useDispatch();
  //   const users = useSelector((s:any) => s.users.list);

  const [users, setUsers] = useState<any>([]);
  const [expanded, setExpanded] = useState<any>({});
  const [isOpen, setIsOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyAddress = { line1: "", line2: "", state: "", city: "", pin: "" };
  const emptyForm = {
    name: "",
    email: "",
    linkedin: "",
    gender: "",
    address: { ...emptyAddress },
  };

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<any>({});

  const validate = (formData: any) => {
    const e: any = {};

    if (!formData.name || !formData.name.trim()) e.name = "Name is required.";
    else if (formData.name.trim().length < 2)
      e.name = "Name must be at least 2 characters.";
    else if (formData.name.trim().length > 50)
      e.name = "Name must be at most 50 characters.";

    if (!formData.email) e.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      e.email = "Email is invalid.";

    if (!formData.linkedin) e.linkedin = "LinkedIn URL is required.";
    else {
      try {
        const u = new URL(formData.linkedin);
        if (!/linkedin\.com/.test(u.hostname))
          e.linkedin = "LinkedIn URL must be from linkedin.com.";
      } catch (_err) {
        e.linkedin = "LinkedIn URL is invalid.";
      }
    }

    if (!formData.gender) e.gender = "Gender is required.";

    if (!formData.address || !formData.address.line1?.trim())
      e.address_line1 = "Address Line 1 is required.";

    if (!formData.address || !formData.address.state)
      e.address_state = "State is required.";

    if (!formData.address || !formData.address.city)
      e.address_city = "City is required.";

    if (!formData.address || !formData.address.pin)
      e.address_pin = "PIN is required.";
    else if (!/^\d{6}$/.test(formData.address.pin))
      e.address_pin = "PIN must be 6 digits.";

    return e;
  };

  const openAdd = () => {
    setForm(emptyForm);
    setErrors({});
    setIsEditMode(false);
    setEditingId(null);
    setIsOpen(true);
  };

  const toggleExpand = (id: any) => {
    // console.log(id);
    setExpanded((prev: any) => ({ ...prev, [id]: !prev[id] }));
  };

  const openEdit = (user: any) => {
    setForm({
      name: user.name,
      email: user.email,
      linkedin: user.linkedin,
      gender: user.gender,
      address: { ...user.address },
    });
    setErrors({});
    setIsEditMode(true);
    setEditingId(user.id);
    setIsOpen(true);
  };

  const handleFormChange = (path: any, value: any) => {
    if (path.startsWith("address.")) {
      const field = path.split(".")[1];
      setForm((f) => ({ ...f, address: { ...f.address, [field]: value } }));
    } else setForm((f) => ({ ...f, [path]: value }));
  };

  const handleSubmit = (e: any) => {
    e?.preventDefault?.();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;

    if (isEditMode && editingId != null) {
      setUsers((prev: any) =>
        prev.map((u: any) => (u.id === editingId ? { ...u, ...form } : u))
      );
      // dispatch(updateUser({ id: editingId, data: form }));
    } else {
      const newUser = { id: Date.now(), ...form };
      setUsers((prev: any) => [newUser, ...prev]);
      // dispatch(addUser(form));
    }

    setIsOpen(false);
  };

  const handleDelete = (id: any) => {
    const user = users.find((u: any) => u.id === id);
    setUsers((prev: any) => prev.filter((u: any) => u.id !== id));
    // dispatch(deleteUser(id));
  };

  useEffect(() => {
    if (form.address.state) {
      const cities = stateCity[form.address.state] || [];
      if (cities.length && !cities.includes(form.address.city)) {
        setForm((f) => ({ ...f, address: { ...f.address, city: "" } }));
      }
    }
  }, [form.address.state]);
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">Users</h1>

        <div className="flex items-center gap-3">
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow hover:scale-[1.01] transition-transform"
          >
            <span className="font-medium">Add User</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden border">
        <div className="overflow-auto">
          <table className="min-w-full divide-y">
            <thead className="bg-slate-50 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  LinkedIn
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Gender
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Address
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y">
              {users.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-slate-400"
                  >
                    No users yet. Click{" "}
                    <span className="font-medium">Add User</span> to create one.
                  </td>
                </tr>
              ) : (
                users.map((u: any) => (
                  <React.Fragment key={u.id}>
                    <tr className="hover:bg-slate-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-slate-800">
                          {u.name}
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-600">{u.email}</div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <a
                          href={u.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-sky-600 underline"
                        >
                          View
                        </a>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-600">{u.gender}</div>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {u.address?.line1 || "-"}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleExpand(u.id)}
                            className="px-2 py-1 border rounded-md text-sm text-slate-700 hover:bg-slate-50"
                            aria-expanded={expanded[u.id]}
                          >
                            {expanded[u.id] ? "Collapse" : "Expand"}
                          </button>

                          <button
                            onClick={() => openEdit(u)}
                            className="px-2 py-1 rounded-md text-sm bg-yellow-100 text-amber-800 hover:bg-yellow-200 flex items-center gap-1"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(u.id)}
                            className="px-2 py-1 rounded-md text-sm bg-red-600 text-white hover:bg-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>

                    {expanded[u.id] && (
                      <tr className="bg-slate-50">
                        <td
                          colSpan={6}
                          className="px-6 py-4 text-sm text-slate-700"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                              <div className="text-xs text-slate-500">
                                Line 1
                              </div>
                              <div className="font-medium">
                                {u.address?.line1 || "-"}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-slate-500">
                                Line 2
                              </div>
                              <div className="font-medium">
                                {u.address?.line2 || "-"}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-slate-500">
                                State
                              </div>
                              <div className="font-medium">
                                {u.address?.state || "-"}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-slate-500">City</div>
                              <div className="font-medium">
                                {u.address?.city || "-"}
                              </div>
                            </div>
                            <div>
                              <div className="text-xs text-slate-500">PIN</div>
                              <div className="font-medium">
                                {u.address?.pin || "-"}
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* add and edit */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <form
            onSubmit={handleSubmit}
            className="bg-white w-full max-w-3xl rounded-lg p-6 shadow-xl overflow-auto max-h-[90vh]"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">
                {isEditMode ? "Edit User" : "Add User"}
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-3 py-1 rounded border text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Name
                </label>
                <input
                  value={form.name}
                  onChange={(e) => handleFormChange("name", e.target.value)}
                  className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
                    errors.name ? "border-red-400" : "border-slate-200"
                  }`}
                  placeholder="Full name"
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  value={form.email}
                  onChange={(e) => handleFormChange("email", e.target.value)}
                  className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
                    errors.email ? "border-red-400" : "border-slate-200"
                  }`}
                  placeholder="name@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700">
                  LinkedIn URL
                </label>
                <input
                  value={form.linkedin}
                  onChange={(e) => handleFormChange("linkedin", e.target.value)}
                  className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
                    errors.linkedin ? "border-red-400" : "border-slate-200"
                  }`}
                  placeholder="https://www.linkedin.com/in/username"
                />
                {errors.linkedin && (
                  <p className="text-red-500 text-xs mt-1">{errors.linkedin}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Gender
                </label>
                <select
                  value={form.gender}
                  onChange={(e) => handleFormChange("gender", e.target.value)}
                  className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
                    errors.gender ? "border-red-400" : "border-slate-200"
                  }`}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && (
                  <p className="text-red-500 text-xs mt-1">{errors.gender}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <h3 className="text-sm font-medium text-slate-700 mb-2">
                  Address
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-500">
                      Line 1
                    </label>
                    <input
                      value={form.address.line1}
                      onChange={(e) =>
                        handleFormChange("address.line1", e.target.value)
                      }
                      className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
                        errors.address_line1
                          ? "border-red-400"
                          : "border-slate-200"
                      }`}
                      placeholder="Street / House no."
                    />
                    {errors.address_line1 && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.address_line1}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-500">
                      Line 2
                    </label>
                    <input
                      value={form.address.line2}
                      onChange={(e) =>
                        handleFormChange("address.line2", e.target.value)
                      }
                      className="mt-1 block w-full rounded-md border px-3 py-2 text-sm border-slate-200"
                      placeholder="Landmark / Area (optional)"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-500">
                      State
                    </label>
                    <select
                      value={form.address.state}
                      onChange={(e) =>
                        handleFormChange("address.state", e.target.value)
                      }
                      className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
                        errors.address_state
                          ? "border-red-400"
                          : "border-slate-200"
                      }`}
                    >
                      <option value="">Select state</option>
                      {Object.keys(stateCity).map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.address_state && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.address_state}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-500">City</label>
                    <select
                      value={form.address.city}
                      onChange={(e) =>
                        handleFormChange("address.city", e.target.value)
                      }
                      disabled={!form.address.state}
                      className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
                        errors.address_city
                          ? "border-red-400"
                          : "border-slate-200"
                      }`}
                    >
                      <option value="">Select city</option>
                      {(stateCity[form.address.state] || []).map((c: any) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    {errors.address_city && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.address_city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-500">PIN</label>
                    <input
                      value={form.address.pin}
                      onChange={(e) =>
                        handleFormChange("address.pin", e.target.value)
                      }
                      className={`mt-1 block w-full rounded-md border px-3 py-2 text-sm ${
                        errors.address_pin
                          ? "border-red-400"
                          : "border-slate-200"
                      }`}
                      placeholder="6 digit PIN"
                    />
                    {errors.address_pin && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.address_pin}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 rounded border hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-4 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700"
              >
                {isEditMode ? "Save Changes" : "Add User"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
