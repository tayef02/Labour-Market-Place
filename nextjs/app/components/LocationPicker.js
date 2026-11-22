"use client";

import { divisionList, upazilaList, allDivisions } from "../lib/locations";

export default function LocationPicker({ form, setForm }) {
  const districts = form.division ? divisionList[form.division] || [] : [];
  const upazilas = form.district ? upazilaList[form.district] || [] : [];

  function pickDivision(event) {
    setForm({
      ...form,
      division: event.target.value,
      district: "",
      upazila: "",
    });
  }

  function pickDistrict(event) {
    setForm({ ...form, district: event.target.value, upazila: "" });
  }

  function pickUpazila(event) {
    setForm({ ...form, upazila: event.target.value });
  }

  return (
    <>
      <div className="field">
        <label htmlFor="division">বিভাগ</label>
        <select
          id="division"
          value={form.division}
          onChange={pickDivision}
          required
        >
          <option value="">বিভাগ বেছে নিন</option>
          {allDivisions.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <div className="two">
        <div className="field">
          <label htmlFor="district">জেলা</label>
          <select
            id="district"
            value={form.district}
            onChange={pickDistrict}
            required
          >
            <option value="">
              {form.division ? "জেলা বেছে নিন" : "আগে বিভাগ বাছুন"}
            </option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="upazila">উপজেলা</label>
          <select
            id="upazila"
            value={form.upazila}
            onChange={pickUpazila}
            required
          >
            <option value="">
              {form.district ? "উপজেলা বেছে নিন" : "আগে জেলা বাছুন"}
            </option>
            {upazilas.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
}
